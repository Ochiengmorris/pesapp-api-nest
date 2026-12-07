import { ConfigService } from '@nestjs/config';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { DepositDto, RequestMoneyDto, SendMoneyDto } from './dto/finance.dto';
export declare class FinanceService {
    private readonly prisma;
    private readonly notifications;
    private readonly config;
    constructor(prisma: PrismaService, notifications: NotificationsService, config: ConfigService);
    private transfer;
    sendMoney(senderId: string, dto: SendMoneyDto): Promise<{
        message: string;
        transaction: {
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
    }>;
    requestMoney(requesterId: string, dto: RequestMoneyDto): Promise<{
        message: string;
        transaction: {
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
    }>;
    approveTransaction(userId: string, transactionId: string): Promise<{
        message: string;
        transaction: {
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
    }>;
    rejectTransaction(userId: string, transactionId: string): Promise<{
        message: string;
    }>;
    deposit(userId: string, dto: DepositDto): Promise<{
        message: string;
        status: string;
        balance: number;
    }>;
    fetchTransactions(userId: string): Promise<{
        transactions: {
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
        }[];
        status: string;
    }>;
    private getOwnedPending;
    private notifyTransferCompleted;
}
