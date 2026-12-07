import { UsersService } from './users.service';
export declare class UsersController {
    private readonly users;
    constructor(users: UsersService);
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
    me(userId: string): Promise<{
        user: {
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
        };
    }>;
}
