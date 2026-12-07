import { JwtService } from '@nestjs/jwt';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwt;
    private readonly mail;
    constructor(prisma: PrismaService, jwt: JwtService, mail: MailService);
    private generateCode;
    register(dto: RegisterDto): Promise<{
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
    }>;
    login(dto: LoginDto): Promise<{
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
    }>;
    verifyEmail(userId: string, code: string): Promise<{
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
    resendVerification(userId: string): Promise<void>;
    private signToken;
}
