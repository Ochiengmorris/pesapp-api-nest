import { randomBytes } from 'crypto';
import { Prisma } from '../generated/prisma/client';

export const generateReferenceId = () =>
  `txn_${Date.now()}_${randomBytes(4).toString('hex')}`;

export const txInclude = {
  sender: { select: { id: true, email: true, username: true } },
  receiver: { select: { id: true, email: true, username: true } },
} satisfies Prisma.TransactionInclude;

export type TransactionWithParties = Prisma.TransactionGetPayload<{
  include: typeof txInclude;
}>;

/** Keeps the response shape the mobile app already expects. */
export function serializeTransaction(t: TransactionWithParties) {
  return {
    ...t,
    amount: t.amount.toNumber(),
    status: t.status.toLowerCase(),
  };
}