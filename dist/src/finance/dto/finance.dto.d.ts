export declare class AmountDto {
    amount: number;
}
export declare class SendMoneyDto extends AmountDto {
    receiverPhone: string;
    transactionType: string;
    description?: string;
}
export declare class RequestMoneyDto extends AmountDto {
    senderPhone: string;
    transactionType: string;
    description?: string;
}
export declare class TransactionActionDto {
    transactionId: string;
}
export declare class DepositDto extends AmountDto {
}
