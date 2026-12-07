import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TransactionModel = runtime.Types.Result.DefaultSelection<Prisma.$TransactionPayload>;
export type AggregateTransaction = {
    _count: TransactionCountAggregateOutputType | null;
    _avg: TransactionAvgAggregateOutputType | null;
    _sum: TransactionSumAggregateOutputType | null;
    _min: TransactionMinAggregateOutputType | null;
    _max: TransactionMaxAggregateOutputType | null;
};
export type TransactionAvgAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type TransactionSumAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type TransactionMinAggregateOutputType = {
    id: string | null;
    referenceId: string | null;
    amount: runtime.Decimal | null;
    transactionType: string | null;
    status: $Enums.TransactionStatus | null;
    description: string | null;
    transactionDate: Date | null;
    senderId: string | null;
    receiverId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TransactionMaxAggregateOutputType = {
    id: string | null;
    referenceId: string | null;
    amount: runtime.Decimal | null;
    transactionType: string | null;
    status: $Enums.TransactionStatus | null;
    description: string | null;
    transactionDate: Date | null;
    senderId: string | null;
    receiverId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TransactionCountAggregateOutputType = {
    id: number;
    referenceId: number;
    amount: number;
    transactionType: number;
    status: number;
    description: number;
    transactionDate: number;
    senderId: number;
    receiverId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type TransactionAvgAggregateInputType = {
    amount?: true;
};
export type TransactionSumAggregateInputType = {
    amount?: true;
};
export type TransactionMinAggregateInputType = {
    id?: true;
    referenceId?: true;
    amount?: true;
    transactionType?: true;
    status?: true;
    description?: true;
    transactionDate?: true;
    senderId?: true;
    receiverId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TransactionMaxAggregateInputType = {
    id?: true;
    referenceId?: true;
    amount?: true;
    transactionType?: true;
    status?: true;
    description?: true;
    transactionDate?: true;
    senderId?: true;
    receiverId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TransactionCountAggregateInputType = {
    id?: true;
    referenceId?: true;
    amount?: true;
    transactionType?: true;
    status?: true;
    description?: true;
    transactionDate?: true;
    senderId?: true;
    receiverId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type TransactionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransactionWhereInput;
    orderBy?: Prisma.TransactionOrderByWithRelationInput | Prisma.TransactionOrderByWithRelationInput[];
    cursor?: Prisma.TransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TransactionCountAggregateInputType;
    _avg?: TransactionAvgAggregateInputType;
    _sum?: TransactionSumAggregateInputType;
    _min?: TransactionMinAggregateInputType;
    _max?: TransactionMaxAggregateInputType;
};
export type GetTransactionAggregateType<T extends TransactionAggregateArgs> = {
    [P in keyof T & keyof AggregateTransaction]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTransaction[P]> : Prisma.GetScalarType<T[P], AggregateTransaction[P]>;
};
export type TransactionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransactionWhereInput;
    orderBy?: Prisma.TransactionOrderByWithAggregationInput | Prisma.TransactionOrderByWithAggregationInput[];
    by: Prisma.TransactionScalarFieldEnum[] | Prisma.TransactionScalarFieldEnum;
    having?: Prisma.TransactionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TransactionCountAggregateInputType | true;
    _avg?: TransactionAvgAggregateInputType;
    _sum?: TransactionSumAggregateInputType;
    _min?: TransactionMinAggregateInputType;
    _max?: TransactionMaxAggregateInputType;
};
export type TransactionGroupByOutputType = {
    id: string;
    referenceId: string;
    amount: runtime.Decimal;
    transactionType: string;
    status: $Enums.TransactionStatus;
    description: string;
    transactionDate: Date;
    senderId: string | null;
    receiverId: string;
    createdAt: Date;
    updatedAt: Date;
    _count: TransactionCountAggregateOutputType | null;
    _avg: TransactionAvgAggregateOutputType | null;
    _sum: TransactionSumAggregateOutputType | null;
    _min: TransactionMinAggregateOutputType | null;
    _max: TransactionMaxAggregateOutputType | null;
};
export type GetTransactionGroupByPayload<T extends TransactionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TransactionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TransactionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TransactionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TransactionGroupByOutputType[P]>;
}>>;
export type TransactionWhereInput = {
    AND?: Prisma.TransactionWhereInput | Prisma.TransactionWhereInput[];
    OR?: Prisma.TransactionWhereInput[];
    NOT?: Prisma.TransactionWhereInput | Prisma.TransactionWhereInput[];
    id?: Prisma.StringFilter<"Transaction"> | string;
    referenceId?: Prisma.StringFilter<"Transaction"> | string;
    amount?: Prisma.DecimalFilter<"Transaction"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFilter<"Transaction"> | string;
    status?: Prisma.EnumTransactionStatusFilter<"Transaction"> | $Enums.TransactionStatus;
    description?: Prisma.StringFilter<"Transaction"> | string;
    transactionDate?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    senderId?: Prisma.StringNullableFilter<"Transaction"> | string | null;
    receiverId?: Prisma.StringFilter<"Transaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    sender?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    receiver?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type TransactionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
    senderId?: Prisma.SortOrderInput | Prisma.SortOrder;
    receiverId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    sender?: Prisma.UserOrderByWithRelationInput;
    receiver?: Prisma.UserOrderByWithRelationInput;
};
export type TransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    referenceId?: string;
    AND?: Prisma.TransactionWhereInput | Prisma.TransactionWhereInput[];
    OR?: Prisma.TransactionWhereInput[];
    NOT?: Prisma.TransactionWhereInput | Prisma.TransactionWhereInput[];
    amount?: Prisma.DecimalFilter<"Transaction"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFilter<"Transaction"> | string;
    status?: Prisma.EnumTransactionStatusFilter<"Transaction"> | $Enums.TransactionStatus;
    description?: Prisma.StringFilter<"Transaction"> | string;
    transactionDate?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    senderId?: Prisma.StringNullableFilter<"Transaction"> | string | null;
    receiverId?: Prisma.StringFilter<"Transaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    sender?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    receiver?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "referenceId">;
export type TransactionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
    senderId?: Prisma.SortOrderInput | Prisma.SortOrder;
    receiverId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.TransactionCountOrderByAggregateInput;
    _avg?: Prisma.TransactionAvgOrderByAggregateInput;
    _max?: Prisma.TransactionMaxOrderByAggregateInput;
    _min?: Prisma.TransactionMinOrderByAggregateInput;
    _sum?: Prisma.TransactionSumOrderByAggregateInput;
};
export type TransactionScalarWhereWithAggregatesInput = {
    AND?: Prisma.TransactionScalarWhereWithAggregatesInput | Prisma.TransactionScalarWhereWithAggregatesInput[];
    OR?: Prisma.TransactionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TransactionScalarWhereWithAggregatesInput | Prisma.TransactionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Transaction"> | string;
    referenceId?: Prisma.StringWithAggregatesFilter<"Transaction"> | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"Transaction"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringWithAggregatesFilter<"Transaction"> | string;
    status?: Prisma.EnumTransactionStatusWithAggregatesFilter<"Transaction"> | $Enums.TransactionStatus;
    description?: Prisma.StringWithAggregatesFilter<"Transaction"> | string;
    transactionDate?: Prisma.DateTimeWithAggregatesFilter<"Transaction"> | Date | string;
    senderId?: Prisma.StringNullableWithAggregatesFilter<"Transaction"> | string | null;
    receiverId?: Prisma.StringWithAggregatesFilter<"Transaction"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Transaction"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Transaction"> | Date | string;
};
export type TransactionCreateInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sender?: Prisma.UserCreateNestedOneWithoutSentTransactionsInput;
    receiver: Prisma.UserCreateNestedOneWithoutReceivedTransactionsInput;
};
export type TransactionUncheckedCreateInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    senderId?: string | null;
    receiverId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TransactionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sender?: Prisma.UserUpdateOneWithoutSentTransactionsNestedInput;
    receiver?: Prisma.UserUpdateOneRequiredWithoutReceivedTransactionsNestedInput;
};
export type TransactionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    senderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    receiverId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionCreateManyInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    senderId?: string | null;
    receiverId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TransactionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    senderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    receiverId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionListRelationFilter = {
    every?: Prisma.TransactionWhereInput;
    some?: Prisma.TransactionWhereInput;
    none?: Prisma.TransactionWhereInput;
};
export type TransactionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TransactionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
    senderId?: Prisma.SortOrder;
    receiverId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TransactionAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type TransactionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
    senderId?: Prisma.SortOrder;
    receiverId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TransactionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    transactionType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    transactionDate?: Prisma.SortOrder;
    senderId?: Prisma.SortOrder;
    receiverId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TransactionSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type TransactionCreateNestedManyWithoutSenderInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutSenderInput, Prisma.TransactionUncheckedCreateWithoutSenderInput> | Prisma.TransactionCreateWithoutSenderInput[] | Prisma.TransactionUncheckedCreateWithoutSenderInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutSenderInput | Prisma.TransactionCreateOrConnectWithoutSenderInput[];
    createMany?: Prisma.TransactionCreateManySenderInputEnvelope;
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
};
export type TransactionCreateNestedManyWithoutReceiverInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutReceiverInput, Prisma.TransactionUncheckedCreateWithoutReceiverInput> | Prisma.TransactionCreateWithoutReceiverInput[] | Prisma.TransactionUncheckedCreateWithoutReceiverInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutReceiverInput | Prisma.TransactionCreateOrConnectWithoutReceiverInput[];
    createMany?: Prisma.TransactionCreateManyReceiverInputEnvelope;
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
};
export type TransactionUncheckedCreateNestedManyWithoutSenderInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutSenderInput, Prisma.TransactionUncheckedCreateWithoutSenderInput> | Prisma.TransactionCreateWithoutSenderInput[] | Prisma.TransactionUncheckedCreateWithoutSenderInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutSenderInput | Prisma.TransactionCreateOrConnectWithoutSenderInput[];
    createMany?: Prisma.TransactionCreateManySenderInputEnvelope;
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
};
export type TransactionUncheckedCreateNestedManyWithoutReceiverInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutReceiverInput, Prisma.TransactionUncheckedCreateWithoutReceiverInput> | Prisma.TransactionCreateWithoutReceiverInput[] | Prisma.TransactionUncheckedCreateWithoutReceiverInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutReceiverInput | Prisma.TransactionCreateOrConnectWithoutReceiverInput[];
    createMany?: Prisma.TransactionCreateManyReceiverInputEnvelope;
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
};
export type TransactionUpdateManyWithoutSenderNestedInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutSenderInput, Prisma.TransactionUncheckedCreateWithoutSenderInput> | Prisma.TransactionCreateWithoutSenderInput[] | Prisma.TransactionUncheckedCreateWithoutSenderInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutSenderInput | Prisma.TransactionCreateOrConnectWithoutSenderInput[];
    upsert?: Prisma.TransactionUpsertWithWhereUniqueWithoutSenderInput | Prisma.TransactionUpsertWithWhereUniqueWithoutSenderInput[];
    createMany?: Prisma.TransactionCreateManySenderInputEnvelope;
    set?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    disconnect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    delete?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    update?: Prisma.TransactionUpdateWithWhereUniqueWithoutSenderInput | Prisma.TransactionUpdateWithWhereUniqueWithoutSenderInput[];
    updateMany?: Prisma.TransactionUpdateManyWithWhereWithoutSenderInput | Prisma.TransactionUpdateManyWithWhereWithoutSenderInput[];
    deleteMany?: Prisma.TransactionScalarWhereInput | Prisma.TransactionScalarWhereInput[];
};
export type TransactionUpdateManyWithoutReceiverNestedInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutReceiverInput, Prisma.TransactionUncheckedCreateWithoutReceiverInput> | Prisma.TransactionCreateWithoutReceiverInput[] | Prisma.TransactionUncheckedCreateWithoutReceiverInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutReceiverInput | Prisma.TransactionCreateOrConnectWithoutReceiverInput[];
    upsert?: Prisma.TransactionUpsertWithWhereUniqueWithoutReceiverInput | Prisma.TransactionUpsertWithWhereUniqueWithoutReceiverInput[];
    createMany?: Prisma.TransactionCreateManyReceiverInputEnvelope;
    set?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    disconnect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    delete?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    update?: Prisma.TransactionUpdateWithWhereUniqueWithoutReceiverInput | Prisma.TransactionUpdateWithWhereUniqueWithoutReceiverInput[];
    updateMany?: Prisma.TransactionUpdateManyWithWhereWithoutReceiverInput | Prisma.TransactionUpdateManyWithWhereWithoutReceiverInput[];
    deleteMany?: Prisma.TransactionScalarWhereInput | Prisma.TransactionScalarWhereInput[];
};
export type TransactionUncheckedUpdateManyWithoutSenderNestedInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutSenderInput, Prisma.TransactionUncheckedCreateWithoutSenderInput> | Prisma.TransactionCreateWithoutSenderInput[] | Prisma.TransactionUncheckedCreateWithoutSenderInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutSenderInput | Prisma.TransactionCreateOrConnectWithoutSenderInput[];
    upsert?: Prisma.TransactionUpsertWithWhereUniqueWithoutSenderInput | Prisma.TransactionUpsertWithWhereUniqueWithoutSenderInput[];
    createMany?: Prisma.TransactionCreateManySenderInputEnvelope;
    set?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    disconnect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    delete?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    update?: Prisma.TransactionUpdateWithWhereUniqueWithoutSenderInput | Prisma.TransactionUpdateWithWhereUniqueWithoutSenderInput[];
    updateMany?: Prisma.TransactionUpdateManyWithWhereWithoutSenderInput | Prisma.TransactionUpdateManyWithWhereWithoutSenderInput[];
    deleteMany?: Prisma.TransactionScalarWhereInput | Prisma.TransactionScalarWhereInput[];
};
export type TransactionUncheckedUpdateManyWithoutReceiverNestedInput = {
    create?: Prisma.XOR<Prisma.TransactionCreateWithoutReceiverInput, Prisma.TransactionUncheckedCreateWithoutReceiverInput> | Prisma.TransactionCreateWithoutReceiverInput[] | Prisma.TransactionUncheckedCreateWithoutReceiverInput[];
    connectOrCreate?: Prisma.TransactionCreateOrConnectWithoutReceiverInput | Prisma.TransactionCreateOrConnectWithoutReceiverInput[];
    upsert?: Prisma.TransactionUpsertWithWhereUniqueWithoutReceiverInput | Prisma.TransactionUpsertWithWhereUniqueWithoutReceiverInput[];
    createMany?: Prisma.TransactionCreateManyReceiverInputEnvelope;
    set?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    disconnect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    delete?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    connect?: Prisma.TransactionWhereUniqueInput | Prisma.TransactionWhereUniqueInput[];
    update?: Prisma.TransactionUpdateWithWhereUniqueWithoutReceiverInput | Prisma.TransactionUpdateWithWhereUniqueWithoutReceiverInput[];
    updateMany?: Prisma.TransactionUpdateManyWithWhereWithoutReceiverInput | Prisma.TransactionUpdateManyWithWhereWithoutReceiverInput[];
    deleteMany?: Prisma.TransactionScalarWhereInput | Prisma.TransactionScalarWhereInput[];
};
export type EnumTransactionStatusFieldUpdateOperationsInput = {
    set?: $Enums.TransactionStatus;
};
export type TransactionCreateWithoutSenderInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    receiver: Prisma.UserCreateNestedOneWithoutReceivedTransactionsInput;
};
export type TransactionUncheckedCreateWithoutSenderInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    receiverId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TransactionCreateOrConnectWithoutSenderInput = {
    where: Prisma.TransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransactionCreateWithoutSenderInput, Prisma.TransactionUncheckedCreateWithoutSenderInput>;
};
export type TransactionCreateManySenderInputEnvelope = {
    data: Prisma.TransactionCreateManySenderInput | Prisma.TransactionCreateManySenderInput[];
    skipDuplicates?: boolean;
};
export type TransactionCreateWithoutReceiverInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sender?: Prisma.UserCreateNestedOneWithoutSentTransactionsInput;
};
export type TransactionUncheckedCreateWithoutReceiverInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    senderId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TransactionCreateOrConnectWithoutReceiverInput = {
    where: Prisma.TransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransactionCreateWithoutReceiverInput, Prisma.TransactionUncheckedCreateWithoutReceiverInput>;
};
export type TransactionCreateManyReceiverInputEnvelope = {
    data: Prisma.TransactionCreateManyReceiverInput | Prisma.TransactionCreateManyReceiverInput[];
    skipDuplicates?: boolean;
};
export type TransactionUpsertWithWhereUniqueWithoutSenderInput = {
    where: Prisma.TransactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.TransactionUpdateWithoutSenderInput, Prisma.TransactionUncheckedUpdateWithoutSenderInput>;
    create: Prisma.XOR<Prisma.TransactionCreateWithoutSenderInput, Prisma.TransactionUncheckedCreateWithoutSenderInput>;
};
export type TransactionUpdateWithWhereUniqueWithoutSenderInput = {
    where: Prisma.TransactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.TransactionUpdateWithoutSenderInput, Prisma.TransactionUncheckedUpdateWithoutSenderInput>;
};
export type TransactionUpdateManyWithWhereWithoutSenderInput = {
    where: Prisma.TransactionScalarWhereInput;
    data: Prisma.XOR<Prisma.TransactionUpdateManyMutationInput, Prisma.TransactionUncheckedUpdateManyWithoutSenderInput>;
};
export type TransactionScalarWhereInput = {
    AND?: Prisma.TransactionScalarWhereInput | Prisma.TransactionScalarWhereInput[];
    OR?: Prisma.TransactionScalarWhereInput[];
    NOT?: Prisma.TransactionScalarWhereInput | Prisma.TransactionScalarWhereInput[];
    id?: Prisma.StringFilter<"Transaction"> | string;
    referenceId?: Prisma.StringFilter<"Transaction"> | string;
    amount?: Prisma.DecimalFilter<"Transaction"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFilter<"Transaction"> | string;
    status?: Prisma.EnumTransactionStatusFilter<"Transaction"> | $Enums.TransactionStatus;
    description?: Prisma.StringFilter<"Transaction"> | string;
    transactionDate?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    senderId?: Prisma.StringNullableFilter<"Transaction"> | string | null;
    receiverId?: Prisma.StringFilter<"Transaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Transaction"> | Date | string;
};
export type TransactionUpsertWithWhereUniqueWithoutReceiverInput = {
    where: Prisma.TransactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.TransactionUpdateWithoutReceiverInput, Prisma.TransactionUncheckedUpdateWithoutReceiverInput>;
    create: Prisma.XOR<Prisma.TransactionCreateWithoutReceiverInput, Prisma.TransactionUncheckedCreateWithoutReceiverInput>;
};
export type TransactionUpdateWithWhereUniqueWithoutReceiverInput = {
    where: Prisma.TransactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.TransactionUpdateWithoutReceiverInput, Prisma.TransactionUncheckedUpdateWithoutReceiverInput>;
};
export type TransactionUpdateManyWithWhereWithoutReceiverInput = {
    where: Prisma.TransactionScalarWhereInput;
    data: Prisma.XOR<Prisma.TransactionUpdateManyMutationInput, Prisma.TransactionUncheckedUpdateManyWithoutReceiverInput>;
};
export type TransactionCreateManySenderInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    receiverId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TransactionCreateManyReceiverInput = {
    id?: string;
    referenceId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType: string;
    status?: $Enums.TransactionStatus;
    description?: string;
    transactionDate?: Date | string;
    senderId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TransactionUpdateWithoutSenderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    receiver?: Prisma.UserUpdateOneRequiredWithoutReceivedTransactionsNestedInput;
};
export type TransactionUncheckedUpdateWithoutSenderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    receiverId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionUncheckedUpdateManyWithoutSenderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    receiverId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionUpdateWithoutReceiverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sender?: Prisma.UserUpdateOneWithoutSentTransactionsNestedInput;
};
export type TransactionUncheckedUpdateWithoutReceiverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    senderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionUncheckedUpdateManyWithoutReceiverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    transactionType?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumTransactionStatusFieldUpdateOperationsInput | $Enums.TransactionStatus;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    transactionDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    senderId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TransactionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    referenceId?: boolean;
    amount?: boolean;
    transactionType?: boolean;
    status?: boolean;
    description?: boolean;
    transactionDate?: boolean;
    senderId?: boolean;
    receiverId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    sender?: boolean | Prisma.Transaction$senderArgs<ExtArgs>;
    receiver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["transaction"]>;
export type TransactionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    referenceId?: boolean;
    amount?: boolean;
    transactionType?: boolean;
    status?: boolean;
    description?: boolean;
    transactionDate?: boolean;
    senderId?: boolean;
    receiverId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    sender?: boolean | Prisma.Transaction$senderArgs<ExtArgs>;
    receiver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["transaction"]>;
export type TransactionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    referenceId?: boolean;
    amount?: boolean;
    transactionType?: boolean;
    status?: boolean;
    description?: boolean;
    transactionDate?: boolean;
    senderId?: boolean;
    receiverId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    sender?: boolean | Prisma.Transaction$senderArgs<ExtArgs>;
    receiver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["transaction"]>;
export type TransactionSelectScalar = {
    id?: boolean;
    referenceId?: boolean;
    amount?: boolean;
    transactionType?: boolean;
    status?: boolean;
    description?: boolean;
    transactionDate?: boolean;
    senderId?: boolean;
    receiverId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type TransactionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "referenceId" | "amount" | "transactionType" | "status" | "description" | "transactionDate" | "senderId" | "receiverId" | "createdAt" | "updatedAt", ExtArgs["result"]["transaction"]>;
export type TransactionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sender?: boolean | Prisma.Transaction$senderArgs<ExtArgs>;
    receiver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type TransactionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sender?: boolean | Prisma.Transaction$senderArgs<ExtArgs>;
    receiver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type TransactionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sender?: boolean | Prisma.Transaction$senderArgs<ExtArgs>;
    receiver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $TransactionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Transaction";
    objects: {
        sender: Prisma.$UserPayload<ExtArgs> | null;
        receiver: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        referenceId: string;
        amount: runtime.Decimal;
        transactionType: string;
        status: $Enums.TransactionStatus;
        description: string;
        transactionDate: Date;
        senderId: string | null;
        receiverId: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["transaction"]>;
    composites: {};
};
export type TransactionGetPayload<S extends boolean | null | undefined | TransactionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TransactionPayload, S>;
export type TransactionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TransactionCountAggregateInputType | true;
};
export interface TransactionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Transaction'];
        meta: {
            name: 'Transaction';
        };
    };
    findUnique<T extends TransactionFindUniqueArgs>(args: Prisma.SelectSubset<T, TransactionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TransactionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TransactionFindFirstArgs>(args?: Prisma.SelectSubset<T, TransactionFindFirstArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TransactionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TransactionFindManyArgs>(args?: Prisma.SelectSubset<T, TransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TransactionCreateArgs>(args: Prisma.SelectSubset<T, TransactionCreateArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TransactionCreateManyArgs>(args?: Prisma.SelectSubset<T, TransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TransactionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TransactionDeleteArgs>(args: Prisma.SelectSubset<T, TransactionDeleteArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TransactionUpdateArgs>(args: Prisma.SelectSubset<T, TransactionUpdateArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TransactionDeleteManyArgs>(args?: Prisma.SelectSubset<T, TransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TransactionUpdateManyArgs>(args: Prisma.SelectSubset<T, TransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TransactionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TransactionUpsertArgs>(args: Prisma.SelectSubset<T, TransactionUpsertArgs<ExtArgs>>): Prisma.Prisma__TransactionClient<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TransactionCountArgs>(args?: Prisma.Subset<T, TransactionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TransactionCountAggregateOutputType> : number>;
    aggregate<T extends TransactionAggregateArgs>(args: Prisma.Subset<T, TransactionAggregateArgs>): Prisma.PrismaPromise<GetTransactionAggregateType<T>>;
    groupBy<T extends TransactionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TransactionGroupByArgs['orderBy'];
    } : {
        orderBy?: TransactionGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TransactionFieldRefs;
}
export interface Prisma__TransactionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    sender<T extends Prisma.Transaction$senderArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Transaction$senderArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    receiver<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TransactionFieldRefs {
    readonly id: Prisma.FieldRef<"Transaction", 'String'>;
    readonly referenceId: Prisma.FieldRef<"Transaction", 'String'>;
    readonly amount: Prisma.FieldRef<"Transaction", 'Decimal'>;
    readonly transactionType: Prisma.FieldRef<"Transaction", 'String'>;
    readonly status: Prisma.FieldRef<"Transaction", 'TransactionStatus'>;
    readonly description: Prisma.FieldRef<"Transaction", 'String'>;
    readonly transactionDate: Prisma.FieldRef<"Transaction", 'DateTime'>;
    readonly senderId: Prisma.FieldRef<"Transaction", 'String'>;
    readonly receiverId: Prisma.FieldRef<"Transaction", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Transaction", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Transaction", 'DateTime'>;
}
export type TransactionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where: Prisma.TransactionWhereUniqueInput;
};
export type TransactionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where: Prisma.TransactionWhereUniqueInput;
};
export type TransactionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where?: Prisma.TransactionWhereInput;
    orderBy?: Prisma.TransactionOrderByWithRelationInput | Prisma.TransactionOrderByWithRelationInput[];
    cursor?: Prisma.TransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TransactionScalarFieldEnum | Prisma.TransactionScalarFieldEnum[];
};
export type TransactionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where?: Prisma.TransactionWhereInput;
    orderBy?: Prisma.TransactionOrderByWithRelationInput | Prisma.TransactionOrderByWithRelationInput[];
    cursor?: Prisma.TransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TransactionScalarFieldEnum | Prisma.TransactionScalarFieldEnum[];
};
export type TransactionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where?: Prisma.TransactionWhereInput;
    orderBy?: Prisma.TransactionOrderByWithRelationInput | Prisma.TransactionOrderByWithRelationInput[];
    cursor?: Prisma.TransactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TransactionScalarFieldEnum | Prisma.TransactionScalarFieldEnum[];
};
export type TransactionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TransactionCreateInput, Prisma.TransactionUncheckedCreateInput>;
};
export type TransactionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TransactionCreateManyInput | Prisma.TransactionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TransactionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    data: Prisma.TransactionCreateManyInput | Prisma.TransactionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TransactionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TransactionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TransactionUpdateInput, Prisma.TransactionUncheckedUpdateInput>;
    where: Prisma.TransactionWhereUniqueInput;
};
export type TransactionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TransactionUpdateManyMutationInput, Prisma.TransactionUncheckedUpdateManyInput>;
    where?: Prisma.TransactionWhereInput;
    limit?: number;
};
export type TransactionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TransactionUpdateManyMutationInput, Prisma.TransactionUncheckedUpdateManyInput>;
    where?: Prisma.TransactionWhereInput;
    limit?: number;
    include?: Prisma.TransactionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TransactionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where: Prisma.TransactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.TransactionCreateInput, Prisma.TransactionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TransactionUpdateInput, Prisma.TransactionUncheckedUpdateInput>;
};
export type TransactionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
    where: Prisma.TransactionWhereUniqueInput;
};
export type TransactionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransactionWhereInput;
    limit?: number;
};
export type Transaction$senderArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type TransactionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TransactionSelect<ExtArgs> | null;
    omit?: Prisma.TransactionOmit<ExtArgs> | null;
    include?: Prisma.TransactionInclude<ExtArgs> | null;
};
