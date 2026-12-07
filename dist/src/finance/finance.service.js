"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_1 = require("../generated/prisma/client");
const notifications_service_1 = require("../notifications/notifications.service");
const prisma_service_1 = require("../prisma/prisma.service");
const finance_helpers_1 = require("./finance.helpers");
const INSUFFICIENT = 'You have Insufficient funds. Top Up to continue';
let FinanceService = class FinanceService {
    prisma;
    notifications;
    config;
    constructor(prisma, notifications, config) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.config = config;
    }
    async transfer(tx, fromId, toId, amount) {
        const debit = async () => {
            const res = await tx.user.updateMany({
                where: { id: fromId, balance: { gte: amount } },
                data: { balance: { decrement: amount } },
            });
            if (res.count === 0)
                throw new common_1.BadRequestException(INSUFFICIENT);
        };
        const credit = () => tx.user.update({
            where: { id: toId },
            data: { balance: { increment: amount } },
        });
        if (fromId < toId) {
            await debit();
            await credit();
        }
        else {
            await credit();
            await debit();
        }
    }
    async sendMoney(senderId, dto) {
        const receiver = await this.prisma.user.findUnique({
            where: { phone: dto.receiverPhone },
            select: { id: true },
        });
        if (!receiver)
            throw new common_1.NotFoundException('Receiver not found.');
        if (receiver.id === senderId) {
            throw new common_1.BadRequestException('You cannot send money to yourself.');
        }
        const amount = new client_1.Prisma.Decimal(dto.amount);
        const transaction = await this.prisma.$transaction(async (tx) => {
            await this.transfer(tx, senderId, receiver.id, amount);
            return tx.transaction.create({
                data: {
                    referenceId: (0, finance_helpers_1.generateReferenceId)(),
                    amount,
                    transactionType: dto.transactionType,
                    description: dto.description ?? '',
                    status: client_1.TransactionStatus.COMPLETED,
                    senderId,
                    receiverId: receiver.id,
                },
                include: finance_helpers_1.txInclude,
            });
        });
        this.notifyTransferCompleted(transaction, {
            sender: (to) => `Transfer successful 🎉. Ksh. ${dto.amount} has been sent to ${to}`,
            receiver: (from) => `Hooray 🎉. You have received Ksh. ${dto.amount} from ${from}`,
        });
        return {
            message: 'Transaction successful.',
            transaction: (0, finance_helpers_1.serializeTransaction)(transaction),
        };
    }
    async requestMoney(requesterId, dto) {
        const payer = await this.prisma.user.findUnique({
            where: { phone: dto.senderPhone },
            select: { id: true },
        });
        if (!payer)
            throw new common_1.NotFoundException('Sender not found.');
        if (payer.id === requesterId) {
            throw new common_1.BadRequestException('You cannot request money from yourself.');
        }
        const transaction = await this.prisma.transaction.create({
            data: {
                referenceId: (0, finance_helpers_1.generateReferenceId)(),
                amount: new client_1.Prisma.Decimal(dto.amount),
                transactionType: dto.transactionType,
                description: dto.description ?? '',
                status: client_1.TransactionStatus.PENDING,
                senderId: payer.id,
                receiverId: requesterId,
            },
            include: finance_helpers_1.txInclude,
        });
        void this.notifications.sendToUser(payer.id, `${transaction.receiver.username} is requesting Ksh. ${dto.amount} from you`, { ...(0, finance_helpers_1.serializeTransaction)(transaction) });
        return {
            message: 'Transaction is pending approval.',
            transaction: (0, finance_helpers_1.serializeTransaction)(transaction),
        };
    }
    async approveTransaction(userId, transactionId) {
        const existing = await this.getOwnedPending(userId, transactionId, 'accept');
        await this.prisma.$transaction(async (tx) => {
            const claimed = await tx.transaction.updateMany({
                where: { id: transactionId, status: client_1.TransactionStatus.PENDING },
                data: { status: client_1.TransactionStatus.COMPLETED },
            });
            if (claimed.count === 0) {
                throw new common_1.BadRequestException('Transaction is not pending.');
            }
            await this.transfer(tx, userId, existing.receiverId, existing.amount);
        });
        const transaction = await this.prisma.transaction.findUniqueOrThrow({
            where: { id: transactionId },
            include: finance_helpers_1.txInclude,
        });
        const amount = transaction.amount.toNumber();
        this.notifyTransferCompleted(transaction, {
            sender: (to) => `Transfer of Ksh. ${amount} to ${to} completed successfully.`,
            receiver: (from) => `You have received Ksh. ${amount} from ${from}`,
        });
        return {
            message: 'Transaction completed successfully.',
            transaction: (0, finance_helpers_1.serializeTransaction)(transaction),
        };
    }
    async rejectTransaction(userId, transactionId) {
        await this.getOwnedPending(userId, transactionId, 'reject');
        const claimed = await this.prisma.transaction.updateMany({
            where: { id: transactionId, status: client_1.TransactionStatus.PENDING },
            data: { status: client_1.TransactionStatus.REJECTED },
        });
        if (claimed.count === 0) {
            throw new common_1.BadRequestException('Transaction is not pending.');
        }
        const transaction = await this.prisma.transaction.findUniqueOrThrow({
            where: { id: transactionId },
            include: finance_helpers_1.txInclude,
        });
        void this.notifications.sendToUser(transaction.receiverId, `${transaction.sender?.username ?? 'Someone'} declined your request for Ksh. ${transaction.amount.toNumber()}`, { ...(0, finance_helpers_1.serializeTransaction)(transaction) });
        return { message: 'Transaction rejected successfully.' };
    }
    async deposit(userId, dto) {
        if (this.config.get('ALLOW_SELF_DEPOSIT') !== 'true') {
            throw new common_1.ForbiddenException('Deposits are currently disabled.');
        }
        const amount = new client_1.Prisma.Decimal(dto.amount);
        const user = await this.prisma.$transaction(async (tx) => {
            const updated = await tx.user.update({
                where: { id: userId },
                data: { balance: { increment: amount } },
                select: { balance: true },
            });
            await tx.transaction.create({
                data: {
                    referenceId: (0, finance_helpers_1.generateReferenceId)(),
                    amount,
                    transactionType: 'deposit',
                    description: 'Deposit',
                    status: client_1.TransactionStatus.COMPLETED,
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
    async fetchTransactions(userId) {
        const transactions = await this.prisma.transaction.findMany({
            where: { OR: [{ senderId: userId }, { receiverId: userId }] },
            include: finance_helpers_1.txInclude,
            orderBy: { createdAt: 'desc' },
        });
        return {
            transactions: transactions.map(finance_helpers_1.serializeTransaction),
            status: 'SUCCESS',
        };
    }
    async getOwnedPending(userId, transactionId, verb) {
        const transaction = await this.prisma.transaction.findUnique({
            where: { id: transactionId },
        });
        if (!transaction)
            throw new common_1.NotFoundException('Transaction not found.');
        if (transaction.senderId !== userId) {
            throw new common_1.ForbiddenException(`You are not authorized to ${verb} this transaction.`);
        }
        if (transaction.status !== client_1.TransactionStatus.PENDING) {
            throw new common_1.BadRequestException('Transaction is not pending.');
        }
        return transaction;
    }
    notifyTransferCompleted(t, messages) {
        const data = { ...(0, finance_helpers_1.serializeTransaction)(t) };
        if (t.senderId) {
            void this.notifications.sendToUser(t.senderId, messages.sender(t.receiver.username), data);
        }
        void this.notifications.sendToUser(t.receiverId, messages.receiver(t.sender?.username ?? 'Someone'), data);
    }
};
exports.FinanceService = FinanceService;
exports.FinanceService = FinanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        config_1.ConfigService])
], FinanceService);
//# sourceMappingURL=finance.service.js.map