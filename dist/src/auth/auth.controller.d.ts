import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
export declare class AuthController {
    private readonly auth;
    private readonly config;
    constructor(auth: AuthService, config: ConfigService);
    private cookieOptions;
    register(dto: RegisterDto, res: Response): Promise<{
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
        token: string;
        status: string;
        message: string;
    }>;
    login(dto: LoginDto, res: Response): Promise<{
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
        token: string;
        status: string;
        message: string;
    }>;
    logout(res: Response): {
        message: string;
    };
    verifyEmail(userId: string, dto: VerifyEmailDto): Promise<{
        status: string;
        message: string;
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
    resendVerification(userId: string): Promise<{
        status: string;
        message: string;
    }>;
}
