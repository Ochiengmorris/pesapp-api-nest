import { Prisma } from '../generated/prisma/client';
export declare const generateReferenceId: () => string;
export declare const txInclude: {
    sender: {
        select: {
            id: true;
            email: true;
            username: true;
        };
    };
    receiver: {
        select: {
            id: true;
            email: true;
            username: true;
        };
    };
};
export type TransactionWithParties = Prisma.TransactionGetPayload<{
    include: typeof txInclude;
}>;
export declare function serializeTransaction(t: TransactionWithParties): {
    amount: number;
    status: string;
    sender: {
        id: string;
        username: string;
        email: string;
    } | null;
    receiver: {
        id: string;
        username: string;
        email: string;
    };
    id: string;
    createdAt: Date;
    updatedAt: Date;
    transactionType: string;
    description: string;
    referenceId: string;
    transactionDate: Date;
    senderId: string | null;
    receiverId: string;
};
