/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, TransactionStatus } from '../generated/prisma/client';
import { FinanceService } from './finance.service';

const fakeTx = (over: Record<string, unknown> = {}) => ({
  id: 't1',
  referenceId: 'txn_1',
  amount: new Prisma.Decimal(250),
  transactionType: 'send',
  status: TransactionStatus.COMPLETED,
  description: '',
  transactionDate: new Date(),
  senderId: 'a',
  receiverId: 'b',
  sender: { id: 'a', email: 'a@x.com', username: 'alice' },
  receiver: { id: 'b', email: 'b@x.com', username: 'bob' },
  createdAt: new Date(),
  updatedAt: new Date(),
  ...over,
});

describe('FinanceService', () => {
  let service: FinanceService;
  let tx: any;
  let prisma: any;
  const notifications = { sendToUser: jest.fn() };
  const config = { get: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    tx = {
      user: { updateMany: jest.fn(), update: jest.fn() },
      transaction: { create: jest.fn(), updateMany: jest.fn() },
    };
    prisma = {
      user: { findUnique: jest.fn() },
      transaction: {
        findUnique: jest.fn(),
        findUniqueOrThrow: jest.fn(),
        updateMany: jest.fn(),
      },
      $transaction: jest.fn((cb: (t: any) => unknown) => cb(tx)),
    };
    service = new FinanceService(prisma, notifications as any, config as any);
  });

  const sendDto = {
    receiverPhone: '254700000002',
    amount: 250,
    transactionType: 'send',
  };

  describe('sendMoney', () => {
    it('404s when the receiver does not exist', async () => {
      prisma.user.findUnique.mockResolvedValue(null);
      await expect(service.sendMoney('a', sendDto)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('rejects sending to yourself', async () => {
      prisma.user.findUnique.mockResolvedValue({ id: 'a' });
      await expect(service.sendMoney('a', sendDto)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('rejects when funds are insufficient and changes nothing', async () => {
      prisma.user.findUnique.mockResolvedValue({ id: 'b' });
      tx.user.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.sendMoney('a', sendDto)).rejects.toThrow(
        BadRequestException,
      );
      expect(tx.user.update).not.toHaveBeenCalled();
      expect(tx.transaction.create).not.toHaveBeenCalled();
      expect(notifications.sendToUser).not.toHaveBeenCalled();
    });

    it('completes a transfer, returns plain numbers and notifies both users', async () => {
      prisma.user.findUnique.mockResolvedValue({ id: 'b' });
      tx.user.updateMany.mockResolvedValue({ count: 1 });
      tx.user.update.mockResolvedValue({});
      tx.transaction.create.mockResolvedValue(fakeTx());

      const res = await service.sendMoney('a', sendDto);

      expect(res.transaction.amount).toBe(250);
      expect(res.transaction.status).toBe('completed');
      expect(tx.user.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ id: 'a' }),
        }),
      );
      expect(notifications.sendToUser).toHaveBeenCalledTimes(2);
    });

    it('always updates users in a fixed id order (deadlock protection)', async () => {
      // sender id "z" sorts after receiver "b": credit must happen before debit
      prisma.user.findUnique.mockResolvedValue({ id: 'b' });
      tx.user.updateMany.mockResolvedValue({ count: 1 });
      tx.user.update.mockResolvedValue({});
      tx.transaction.create.mockResolvedValue(
        fakeTx({ senderId: 'z', receiverId: 'b' }),
      );

      await service.sendMoney('z', sendDto);

      const credit = tx.user.update.mock.invocationCallOrder[0];
      const debit = tx.user.updateMany.mock.invocationCallOrder[0];
      expect(credit).toBeLessThan(debit);
    });
  });

  describe('approveTransaction', () => {
    it('404s for an unknown transaction', async () => {
      prisma.transaction.findUnique.mockResolvedValue(null);
      await expect(service.approveTransaction('a', 't1')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('forbids anyone but the payer', async () => {
      prisma.transaction.findUnique.mockResolvedValue(
        fakeTx({ senderId: 'someone-else', status: TransactionStatus.PENDING }),
      );
      await expect(service.approveTransaction('a', 't1')).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('rejects a transaction that is not pending', async () => {
      prisma.transaction.findUnique.mockResolvedValue(
        fakeTx({ status: TransactionStatus.COMPLETED }),
      );
      await expect(service.approveTransaction('a', 't1')).rejects.toThrow(
        BadRequestException,
      );
    });

    it('does not move money when another request already claimed it', async () => {
      prisma.transaction.findUnique.mockResolvedValue(
        fakeTx({ status: TransactionStatus.PENDING }),
      );
      tx.transaction.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.approveTransaction('a', 't1')).rejects.toThrow(
        BadRequestException,
      );
      expect(tx.user.updateMany).not.toHaveBeenCalled();
      expect(tx.user.update).not.toHaveBeenCalled();
    });
  });

  describe('deposit', () => {
    it('is forbidden unless ALLOW_SELF_DEPOSIT=true', async () => {
      config.get.mockReturnValue(undefined);
      await expect(service.deposit('a', { amount: 500 })).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('credits the user and returns the new balance', async () => {
      config.get.mockReturnValue('true');
      tx.user.update.mockResolvedValue({ balance: new Prisma.Decimal(500) });
      tx.transaction.create.mockResolvedValue({});

      const res = await service.deposit('a', { amount: 500 });

      expect(res.balance).toBe(500);
      expect(tx.transaction.create).toHaveBeenCalled();
    });
  });
});