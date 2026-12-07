import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, TransactionStatus } from '../generated/prisma/client';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import {
  DepositDto,
  RequestMoneyDto,
  SendMoneyDto,
} from './dto/finance.dto';
import {
  generateReferenceId,
  serializeTransaction,
  TransactionWithParties,
  txInclude,
} from './finance.helpers';

const INSUFFICIENT = 'You have Insufficient funds. Top Up to continue';

@Injectable()
export class FinanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Moves money between two users inside an existing DB transaction.
   * - The debit is conditional (balance >= amount), so it cannot overdraw
   *   even with concurrent requests.
   * - Updates run in a fixed id order so opposite transfers can't deadlock.
   */
  private async transfer(
    tx: Prisma.TransactionClient,
    fromId: string,
    toId: string,
    amount: Prisma.Decimal,
  ) {
    const debit = async () => {
      const res = await tx.user.updateMany({
        where: { id: fromId, balance: { gte: amount } },
        data: { balance: { decrement: amount } },
      });
      if (res.count === 0) throw new BadRequestException(INSUFFICIENT);
    };
    const credit = () =>
      tx.user.update({
        where: { id: toId },
        data: { balance: { increment: amount } },
      });

    if (fromId < toId) {
      await debit();
      await credit();
    } else {
      await credit();
      await debit();
    }
  }

  // ---------- Send money ----------
  async sendMoney(senderId: string, dto: SendMoneyDto) {
    const receiver = await this.prisma.user.findUnique({
      where: { phone: dto.receiverPhone },
      select: { id: true },
    });
    if (!receiver) throw new NotFoundException('Receiver not found.');
    if (receiver.id === senderId) {
      throw new BadRequestException('You cannot send money to yourself.');
    }

    const amount = new Prisma.Decimal(dto.amount);

    const transaction = await this.prisma.$transaction(async (tx) => {
      await this.transfer(tx, senderId, receiver.id, amount);
      return tx.transaction.create({
        data: {
          referenceId: generateReferenceId(),
          amount,
          transactionType: dto.transactionType,
          description: dto.description ?? '',
          status: TransactionStatus.COMPLETED,
          senderId,
          receiverId: receiver.id,
        },
        include: txInclude,
      });
    });

    this.notifyTransferCompleted(transaction, {
      sender: (to) =>
        `Transfer successful 🎉. Ksh. ${dto.amount} has been sent to ${to}`,
      receiver: (from) =>
        `Hooray 🎉. You have received Ksh. ${dto.amount} from ${from}`,
    });

    return {
      message: 'Transaction successful.',
      transaction: serializeTransaction(transaction),
    };
  }

  // ---------- Request money ----------
  async requestMoney(requesterId: string, dto: RequestMoneyDto) {
    const payer = await this.prisma.user.findUnique({
      where: { phone: dto.senderPhone },
      select: { id: true },
    });
    if (!payer) throw new NotFoundException('Sender not found.');
    if (payer.id === requesterId) {
      throw new BadRequestException('You cannot request money from yourself.');
    }

    const transaction = await this.prisma.transaction.create({
      data: {
        referenceId: generateReferenceId(),
        amount: new Prisma.Decimal(dto.amount),
        transactionType: dto.transactionType,
        description: dto.description ?? '',
        status: TransactionStatus.PENDING,
        senderId: payer.id,
        receiverId: requesterId,
      },
      include: txInclude,
    });

    void this.notifications.sendToUser(
      payer.id,
      `${transaction.receiver.username} is requesting Ksh. ${dto.amount} from you`,
      { ...serializeTransaction(transaction) },
    );

    return {
      message: 'Transaction is pending approval.',
      transaction: serializeTransaction(transaction),
    };
  }

  // ---------- Approve a request (payer only) ----------
  async approveTransaction(userId: string, transactionId: string) {
    const existing = await this.getOwnedPending(
      userId,
      transactionId,
      'accept',
    );

    await this.prisma.$transaction(async (tx) => {
      // Claim it first: only one concurrent approval can win.
      const claimed = await tx.transaction.updateMany({
        where: { id: transactionId, status: TransactionStatus.PENDING },
        data: { status: TransactionStatus.COMPLETED },
      });
      if (claimed.count === 0) {
        throw new BadRequestException('Transaction is not pending.');
      }
      // If the payer lacks funds this throws and the claim is rolled back.
      await this.transfer(tx, userId, existing.receiverId, existing.amount);
    });

    const transaction = await this.prisma.transaction.findUniqueOrThrow({
      where: { id: transactionId },
      include: txInclude,
    });

    const amount = transaction.amount.toNumber();
    this.notifyTransferCompleted(transaction, {
      sender: (to) =>
        `Transfer of Ksh. ${amount} to ${to} completed successfully.`,
      receiver: (from) => `You have received Ksh. ${amount} from ${from}`,
    });

    return {
      message: 'Transaction completed successfully.',
      transaction: serializeTransaction(transaction),
    };
  }

  // ---------- Reject a request (payer only) ----------
  async rejectTransaction(userId: string, transactionId: string) {
    await this.getOwnedPending(userId, transactionId, 'reject');

    const claimed = await this.prisma.transaction.updateMany({
      where: { id: transactionId, status: TransactionStatus.PENDING },
      data: { status: TransactionStatus.REJECTED },
    });
    if (claimed.count === 0) {
      throw new BadRequestException('Transaction is not pending.');
    }

    const transaction = await this.prisma.transaction.findUniqueOrThrow({
      where: { id: transactionId },
      include: txInclude,
    });

    void this.notifications.sendToUser(
      transaction.receiverId,
      `${transaction.sender?.username ?? 'Someone'} declined your request for Ksh. ${transaction.amount.toNumber()}`,
      { ...serializeTransaction(transaction) },
    );

    return { message: 'Transaction rejected successfully.' };
  }

  // ---------- Deposit (dev/test only until a real payment provider) ----------
  async deposit(userId: string, dto: DepositDto) {
    if (this.config.get('ALLOW_SELF_DEPOSIT') !== 'true') {
      throw new ForbiddenException('Deposits are currently disabled.');
    }
    const amount = new Prisma.Decimal(dto.amount);

    const user = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.user.update({
        where: { id: userId },
        data: { balance: { increment: amount } },
        select: { balance: true },
      });
      await tx.transaction.create({
        data: {
          referenceId: generateReferenceId(),
          amount,
          transactionType: 'deposit',
          description: 'Deposit',
          status: TransactionStatus.COMPLETED,
          senderId: null,
          receiverId: userId,
        },
      });
      return updated;
    });

    return {
      message: 'Deposit successful.',
      status: 'SUCCESS',
      balance: user.balance.toNumber(),
    };
  }

  // ---------- List my transactions ----------
  async fetchTransactions(userId: string) {
    const transactions = await this.prisma.transaction.findMany({
      where: { OR: [{ senderId: userId }, { receiverId: userId }] },
      include: txInclude,
      orderBy: { createdAt: 'desc' },
    });

    return {
      transactions: transactions.map(serializeTransaction),
      status: 'SUCCESS',
    };
  }

  // ---------- internals ----------
  private async getOwnedPending(
    userId: string,
    transactionId: string,
    verb: 'accept' | 'reject',
  ) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id: transactionId },
    });
    if (!transaction) throw new NotFoundException('Transaction not found.');

    if (transaction.senderId !== userId) {
      throw new ForbiddenException(
        `You are not authorized to ${verb} this transaction.`,
      );
    }
    if (transaction.status !== TransactionStatus.PENDING) {
      throw new BadRequestException('Transaction is not pending.');
    }
    return transaction;
  }

  private notifyTransferCompleted(
    t: TransactionWithParties,
    messages: {
      sender: (receiverName: string) => string;
      receiver: (senderName: string) => string;
    },
  ) {
    const data = { ...serializeTransaction(t) };
    if (t.senderId) {
      void this.notifications.sendToUser(
        t.senderId,
        messages.sender(t.receiver.username),
        data,
      );
    }
    void this.notifications.sendToUser(
      t.receiverId,
      messages.receiver(t.sender?.username ?? 'Someone'),
      data,
    );
  }
}