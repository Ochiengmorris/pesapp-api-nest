import { DepositDto, RequestMoneyDto, SendMoneyDto, TransactionActionDto } from './dto/finance.dto';
import { FinanceService } from './finance.service';
export declare class FinanceController {
    private readonly finance;
    constructor(finance: FinanceService);
    sendMoney(userId: string, dto: SendMoneyDto): Promise<{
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
    requestMoney(userId: string, dto: RequestMoneyDto): Promise<{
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
    approve(userId: string, dto: TransactionActionDto): Promise<{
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
    reject(userId: string, dto: TransactionActionDto): Promise<{
        message: string;
    }>;
    deposit(userId: string, dto: DepositDto): Promise<{
        message: string;
        status: string;
        balance: number;
    }>;
    transactions(userId: string): Promise<{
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
}
