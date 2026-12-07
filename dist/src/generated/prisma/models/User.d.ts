import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserAvgAggregateOutputType = {
    balance: runtime.Decimal | null;
};
export type UserSumAggregateOutputType = {
    balance: runtime.Decimal | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    username: string | null;
    email: string | null;
    password: string | null;
    phone: string | null;
    role: $Enums.Role | null;
    balance: runtime.Decimal | null;
    isVerified: boolean | null;
    verificationToken: string | null;
    verificationTokenExpiresAt: Date | null;
    resetPasswordToken: string | null;
    resetPasswordExpiresAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    username: string | null;
    email: string | null;
    password: string | null;
    phone: string | null;
    role: $Enums.Role | null;
    balance: runtime.Decimal | null;
    isVerified: boolean | null;
    verificationToken: string | null;
    verificationTokenExpiresAt: Date | null;
    resetPasswordToken: string | null;
    resetPasswordExpiresAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    username: number;
    email: number;
    password: number;
    phone: number;
    role: number;
    balance: number;
    isVerified: number;
    verificationToken: number;
    verificationTokenExpiresAt: number;
    resetPasswordToken: number;
    resetPasswordExpiresAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserAvgAggregateInputType = {
    balance?: true;
};
export type UserSumAggregateInputType = {
    balance?: true;
};
export type UserMinAggregateInputType = {
    id?: true;
    username?: true;
    email?: true;
    password?: true;
    phone?: true;
    role?: true;
    balance?: true;
    isVerified?: true;
    verificationToken?: true;
    verificationTokenExpiresAt?: true;
    resetPasswordToken?: true;
    resetPasswordExpiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    username?: true;
    email?: true;
    password?: true;
    phone?: true;
    role?: true;
    balance?: true;
    isVerified?: true;
    verificationToken?: true;
    verificationTokenExpiresAt?: true;
    resetPasswordToken?: true;
    resetPasswordExpiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    username?: true;
    email?: true;
    password?: true;
    phone?: true;
    role?: true;
    balance?: true;
    isVerified?: true;
    verificationToken?: true;
    verificationTokenExpiresAt?: true;
    resetPasswordToken?: true;
    resetPasswordExpiresAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserCountAggregateInputType;
    _avg?: UserAvgAggregateInputType;
    _sum?: UserSumAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _avg?: UserAvgAggregateInputType;
    _sum?: UserSumAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role: $Enums.Role;
    balance: runtime.Decimal;
    isVerified: boolean;
    verificationToken: string | null;
    verificationTokenExpiresAt: Date | null;
    resetPasswordToken: string | null;
    resetPasswordExpiresAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    username?: Prisma.StringFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    password?: Prisma.StringFilter<"User"> | string;
    phone?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumRoleFilter<"User"> | $Enums.Role;
    balance?: Prisma.DecimalFilter<"User"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFilter<"User"> | boolean;
    verificationToken?: Prisma.StringNullableFilter<"User"> | string | null;
    verificationTokenExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    resetPasswordToken?: Prisma.StringNullableFilter<"User"> | string | null;
    resetPasswordExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    pushToken?: Prisma.XOR<Prisma.PushTokenNullableScalarRelationFilter, Prisma.PushTokenWhereInput> | null;
    sentTransactions?: Prisma.TransactionListRelationFilter;
    receivedTransactions?: Prisma.TransactionListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    balance?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verificationToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    verificationTokenExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    pushToken?: Prisma.PushTokenOrderByWithRelationInput;
    sentTransactions?: Prisma.TransactionOrderByRelationAggregateInput;
    receivedTransactions?: Prisma.TransactionOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    username?: string;
    email?: string;
    phone?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    password?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumRoleFilter<"User"> | $Enums.Role;
    balance?: Prisma.DecimalFilter<"User"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFilter<"User"> | boolean;
    verificationToken?: Prisma.StringNullableFilter<"User"> | string | null;
    verificationTokenExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    resetPasswordToken?: Prisma.StringNullableFilter<"User"> | string | null;
    resetPasswordExpiresAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    pushToken?: Prisma.XOR<Prisma.PushTokenNullableScalarRelationFilter, Prisma.PushTokenWhereInput> | null;
    sentTransactions?: Prisma.TransactionListRelationFilter;
    receivedTransactions?: Prisma.TransactionListRelationFilter;
}, "id" | "username" | "email" | "phone">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    balance?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verificationToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    verificationTokenExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrderInput | Prisma.SortOrder;
    resetPasswordExpiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _avg?: Prisma.UserAvgOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
    _sum?: Prisma.UserSumOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    username?: Prisma.StringWithAggregatesFilter<"User"> | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    password?: Prisma.StringWithAggregatesFilter<"User"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"User"> | string;
    role?: Prisma.EnumRoleWithAggregatesFilter<"User"> | $Enums.Role;
    balance?: Prisma.DecimalWithAggregatesFilter<"User"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    verificationToken?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    verificationTokenExpiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    resetPasswordToken?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    resetPasswordExpiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
};
export type UserCreateInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pushToken?: Prisma.PushTokenCreateNestedOneWithoutUserInput;
    sentTransactions?: Prisma.TransactionCreateNestedManyWithoutSenderInput;
    receivedTransactions?: Prisma.TransactionCreateNestedManyWithoutReceiverInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pushToken?: Prisma.PushTokenUncheckedCreateNestedOneWithoutUserInput;
    sentTransactions?: Prisma.TransactionUncheckedCreateNestedManyWithoutSenderInput;
    receivedTransactions?: Prisma.TransactionUncheckedCreateNestedManyWithoutReceiverInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pushToken?: Prisma.PushTokenUpdateOneWithoutUserNestedInput;
    sentTransactions?: Prisma.TransactionUpdateManyWithoutSenderNestedInput;
    receivedTransactions?: Prisma.TransactionUpdateManyWithoutReceiverNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pushToken?: Prisma.PushTokenUncheckedUpdateOneWithoutUserNestedInput;
    sentTransactions?: Prisma.TransactionUncheckedUpdateManyWithoutSenderNestedInput;
    receivedTransactions?: Prisma.TransactionUncheckedUpdateManyWithoutReceiverNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    balance?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verificationToken?: Prisma.SortOrder;
    verificationTokenExpiresAt?: Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrder;
    resetPasswordExpiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserAvgOrderByAggregateInput = {
    balance?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    balance?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verificationToken?: Prisma.SortOrder;
    verificationTokenExpiresAt?: Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrder;
    resetPasswordExpiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    username?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    balance?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verificationToken?: Prisma.SortOrder;
    verificationTokenExpiresAt?: Prisma.SortOrder;
    resetPasswordToken?: Prisma.SortOrder;
    resetPasswordExpiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserSumOrderByAggregateInput = {
    balance?: Prisma.SortOrder;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type UserCreateNestedOneWithoutSentTransactionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSentTransactionsInput, Prisma.UserUncheckedCreateWithoutSentTransactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSentTransactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedOneWithoutReceivedTransactionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReceivedTransactionsInput, Prisma.UserUncheckedCreateWithoutReceivedTransactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReceivedTransactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutSentTransactionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSentTransactionsInput, Prisma.UserUncheckedCreateWithoutSentTransactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSentTransactionsInput;
    upsert?: Prisma.UserUpsertWithoutSentTransactionsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSentTransactionsInput, Prisma.UserUpdateWithoutSentTransactionsInput>, Prisma.UserUncheckedUpdateWithoutSentTransactionsInput>;
};
export type UserUpdateOneRequiredWithoutReceivedTransactionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReceivedTransactionsInput, Prisma.UserUncheckedCreateWithoutReceivedTransactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReceivedTransactionsInput;
    upsert?: Prisma.UserUpsertWithoutReceivedTransactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutReceivedTransactionsInput, Prisma.UserUpdateWithoutReceivedTransactionsInput>, Prisma.UserUncheckedUpdateWithoutReceivedTransactionsInput>;
};
export type UserCreateNestedOneWithoutPushTokenInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPushTokenInput, Prisma.UserUncheckedCreateWithoutPushTokenInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPushTokenInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutPushTokenNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPushTokenInput, Prisma.UserUncheckedCreateWithoutPushTokenInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPushTokenInput;
    upsert?: Prisma.UserUpsertWithoutPushTokenInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutPushTokenInput, Prisma.UserUpdateWithoutPushTokenInput>, Prisma.UserUncheckedUpdateWithoutPushTokenInput>;
};
export type UserCreateWithoutSentTransactionsInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pushToken?: Prisma.PushTokenCreateNestedOneWithoutUserInput;
    receivedTransactions?: Prisma.TransactionCreateNestedManyWithoutReceiverInput;
};
export type UserUncheckedCreateWithoutSentTransactionsInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pushToken?: Prisma.PushTokenUncheckedCreateNestedOneWithoutUserInput;
    receivedTransactions?: Prisma.TransactionUncheckedCreateNestedManyWithoutReceiverInput;
};
export type UserCreateOrConnectWithoutSentTransactionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSentTransactionsInput, Prisma.UserUncheckedCreateWithoutSentTransactionsInput>;
};
export type UserCreateWithoutReceivedTransactionsInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pushToken?: Prisma.PushTokenCreateNestedOneWithoutUserInput;
    sentTransactions?: Prisma.TransactionCreateNestedManyWithoutSenderInput;
};
export type UserUncheckedCreateWithoutReceivedTransactionsInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pushToken?: Prisma.PushTokenUncheckedCreateNestedOneWithoutUserInput;
    sentTransactions?: Prisma.TransactionUncheckedCreateNestedManyWithoutSenderInput;
};
export type UserCreateOrConnectWithoutReceivedTransactionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReceivedTransactionsInput, Prisma.UserUncheckedCreateWithoutReceivedTransactionsInput>;
};
export type UserUpsertWithoutSentTransactionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSentTransactionsInput, Prisma.UserUncheckedUpdateWithoutSentTransactionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSentTransactionsInput, Prisma.UserUncheckedCreateWithoutSentTransactionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSentTransactionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSentTransactionsInput, Prisma.UserUncheckedUpdateWithoutSentTransactionsInput>;
};
export type UserUpdateWithoutSentTransactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pushToken?: Prisma.PushTokenUpdateOneWithoutUserNestedInput;
    receivedTransactions?: Prisma.TransactionUpdateManyWithoutReceiverNestedInput;
};
export type UserUncheckedUpdateWithoutSentTransactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pushToken?: Prisma.PushTokenUncheckedUpdateOneWithoutUserNestedInput;
    receivedTransactions?: Prisma.TransactionUncheckedUpdateManyWithoutReceiverNestedInput;
};
export type UserUpsertWithoutReceivedTransactionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutReceivedTransactionsInput, Prisma.UserUncheckedUpdateWithoutReceivedTransactionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReceivedTransactionsInput, Prisma.UserUncheckedCreateWithoutReceivedTransactionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutReceivedTransactionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReceivedTransactionsInput, Prisma.UserUncheckedUpdateWithoutReceivedTransactionsInput>;
};
export type UserUpdateWithoutReceivedTransactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pushToken?: Prisma.PushTokenUpdateOneWithoutUserNestedInput;
    sentTransactions?: Prisma.TransactionUpdateManyWithoutSenderNestedInput;
};
export type UserUncheckedUpdateWithoutReceivedTransactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pushToken?: Prisma.PushTokenUncheckedUpdateOneWithoutUserNestedInput;
    sentTransactions?: Prisma.TransactionUncheckedUpdateManyWithoutSenderNestedInput;
};
export type UserCreateWithoutPushTokenInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sentTransactions?: Prisma.TransactionCreateNestedManyWithoutSenderInput;
    receivedTransactions?: Prisma.TransactionCreateNestedManyWithoutReceiverInput;
};
export type UserUncheckedCreateWithoutPushTokenInput = {
    id?: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    role?: $Enums.Role;
    balance?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: boolean;
    verificationToken?: string | null;
    verificationTokenExpiresAt?: Date | string | null;
    resetPasswordToken?: string | null;
    resetPasswordExpiresAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sentTransactions?: Prisma.TransactionUncheckedCreateNestedManyWithoutSenderInput;
    receivedTransactions?: Prisma.TransactionUncheckedCreateNestedManyWithoutReceiverInput;
};
export type UserCreateOrConnectWithoutPushTokenInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutPushTokenInput, Prisma.UserUncheckedCreateWithoutPushTokenInput>;
};
export type UserUpsertWithoutPushTokenInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutPushTokenInput, Prisma.UserUncheckedUpdateWithoutPushTokenInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutPushTokenInput, Prisma.UserUncheckedCreateWithoutPushTokenInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutPushTokenInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutPushTokenInput, Prisma.UserUncheckedUpdateWithoutPushTokenInput>;
};
export type UserUpdateWithoutPushTokenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sentTransactions?: Prisma.TransactionUpdateManyWithoutSenderNestedInput;
    receivedTransactions?: Prisma.TransactionUpdateManyWithoutReceiverNestedInput;
};
export type UserUncheckedUpdateWithoutPushTokenInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    username?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    balance?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verificationToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verificationTokenExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resetPasswordToken?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resetPasswordExpiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sentTransactions?: Prisma.TransactionUncheckedUpdateManyWithoutSenderNestedInput;
    receivedTransactions?: Prisma.TransactionUncheckedUpdateManyWithoutReceiverNestedInput;
};
export type UserCountOutputType = {
    sentTransactions: number;
    receivedTransactions: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sentTransactions?: boolean | UserCountOutputTypeCountSentTransactionsArgs;
    receivedTransactions?: boolean | UserCountOutputTypeCountReceivedTransactionsArgs;
};
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
export type UserCountOutputTypeCountSentTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransactionWhereInput;
};
export type UserCountOutputTypeCountReceivedTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TransactionWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    username?: boolean;
    email?: boolean;
    password?: boolean;
    phone?: boolean;
    role?: boolean;
    balance?: boolean;
    isVerified?: boolean;
    verificationToken?: boolean;
    verificationTokenExpiresAt?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    pushToken?: boolean | Prisma.User$pushTokenArgs<ExtArgs>;
    sentTransactions?: boolean | Prisma.User$sentTransactionsArgs<ExtArgs>;
    receivedTransactions?: boolean | Prisma.User$receivedTransactionsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    username?: boolean;
    email?: boolean;
    password?: boolean;
    phone?: boolean;
    role?: boolean;
    balance?: boolean;
    isVerified?: boolean;
    verificationToken?: boolean;
    verificationTokenExpiresAt?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    username?: boolean;
    email?: boolean;
    password?: boolean;
    phone?: boolean;
    role?: boolean;
    balance?: boolean;
    isVerified?: boolean;
    verificationToken?: boolean;
    verificationTokenExpiresAt?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    username?: boolean;
    email?: boolean;
    password?: boolean;
    phone?: boolean;
    role?: boolean;
    balance?: boolean;
    isVerified?: boolean;
    verificationToken?: boolean;
    verificationTokenExpiresAt?: boolean;
    resetPasswordToken?: boolean;
    resetPasswordExpiresAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "username" | "email" | "password" | "phone" | "role" | "balance" | "isVerified" | "verificationToken" | "verificationTokenExpiresAt" | "resetPasswordToken" | "resetPasswordExpiresAt" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pushToken?: boolean | Prisma.User$pushTokenArgs<ExtArgs>;
    sentTransactions?: boolean | Prisma.User$sentTransactionsArgs<ExtArgs>;
    receivedTransactions?: boolean | Prisma.User$receivedTransactionsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        pushToken: Prisma.$PushTokenPayload<ExtArgs> | null;
        sentTransactions: Prisma.$TransactionPayload<ExtArgs>[];
        receivedTransactions: Prisma.$TransactionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        username: string;
        email: string;
        password: string;
        phone: string;
        role: $Enums.Role;
        balance: runtime.Decimal;
        isVerified: boolean;
        verificationToken: string | null;
        verificationTokenExpiresAt: Date | null;
        resetPasswordToken: string | null;
        resetPasswordExpiresAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserFieldRefs;
}
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pushToken<T extends Prisma.User$pushTokenArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$pushTokenArgs<ExtArgs>>): Prisma.Prisma__PushTokenClient<runtime.Types.Result.GetResult<Prisma.$PushTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    sentTransactions<T extends Prisma.User$sentTransactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$sentTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    receivedTransactions<T extends Prisma.User$receivedTransactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$receivedTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly username: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly password: Prisma.FieldRef<"User", 'String'>;
    readonly phone: Prisma.FieldRef<"User", 'String'>;
    readonly role: Prisma.FieldRef<"User", 'Role'>;
    readonly balance: Prisma.FieldRef<"User", 'Decimal'>;
    readonly isVerified: Prisma.FieldRef<"User", 'Boolean'>;
    readonly verificationToken: Prisma.FieldRef<"User", 'String'>;
    readonly verificationTokenExpiresAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly resetPasswordToken: Prisma.FieldRef<"User", 'String'>;
    readonly resetPasswordExpiresAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
}
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    where: Prisma.UserWhereUniqueInput;
};
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type User$pushTokenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PushTokenSelect<ExtArgs> | null;
    omit?: Prisma.PushTokenOmit<ExtArgs> | null;
    include?: Prisma.PushTokenInclude<ExtArgs> | null;
    where?: Prisma.PushTokenWhereInput;
};
export type User$sentTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$receivedTransactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
};
