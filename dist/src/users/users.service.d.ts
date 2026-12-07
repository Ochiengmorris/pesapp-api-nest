import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
export declare const publicUserSelect: {
    id: true;
    username: true;
    email: true;
    phone: true;
    role: true;
    balance: true;
    isVerified: true;
    createdAt: true;
    updatedAt: true;
};
export declare function serializeUser<T extends {
    balance: Prisma.Decimal;
}>(user: T): T & {
    balance: number;
};
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        id: string;
        username: string;
        email: string;
        phone: string;
        role: import("../generated/prisma/enums").Role;
        balance: import("@prisma/client-runtime-utils").Decimal;
        isVerified: boolean;
        createdAt: Date;
        updatedAt: Date;
    } & {
        balance: number;
    })[]>;
    findById(id: string): Promise<{
        id: string;
        username: string;
        email: string;
        phone: string;
        role: import("../generated/prisma/enums").Role;
        balance: import("@prisma/client-runtime-utils").Decimal;
        isVerified: boolean;
        createdAt: Date;
        updatedAt: Date;
    } & {
        balance: number;
    }>;
}
