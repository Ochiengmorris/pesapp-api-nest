"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const crypto_1 = require("crypto");
const mail_service_1 = require("../mail/mail.service");
const prisma_service_1 = require("../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
const SALT_ROUNDS = 12;
const VERIFICATION_TTL_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
let AuthService = class AuthService {
    prisma;
    jwt;
    mail;
    constructor(prisma, jwt, mail) {
        this.prisma = prisma;
        this.jwt = jwt;
        this.mail = mail;
    }
    generateCode() {
        return (0, crypto_1.randomInt)(100000, 1000000).toString();
    }
    async register(dto) {
        const existing = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { email: dto.email },
                    { username: dto.username },
                    { phone: dto.phone },
                ],
            },
            select: { email: true, username: true, phone: true },
        });
        if (existing) {
            const field = existing.email === dto.email
                ? 'email'
                : existing.username === dto.username
                    ? 'username'
                    : 'phone';
            throw new common_1.ConflictException(`The ${field} is already in use.`);
        }
        const verificationToken = this.generateCode();
        const user = await this.prisma.user.create({
            data: {
                username: dto.username,
                email: dto.email,
                phone: dto.phone,
                password: await bcrypt.hash(dto.password, SALT_ROUNDS),
                verificationToken,
                verificationTokenExpiresAt: new Date(Date.now() + VERIFICATION_TTL_MS),
            },
            select: users_service_1.publicUserSelect,
        });
        void this.mail.sendVerificationEmail(user.email, user.username, verificationToken);
        return {
            user: (0, users_service_1.serializeUser)(user),
            token: await this.signToken(user),
        };
    }
    async login(dto) {
        const record = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        const ok = record && (await bcrypt.compare(dto.password, record.password));
        if (!record || !ok) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const user = await this.prisma.user.findUniqueOrThrow({
            where: { id: record.id },
            select: users_service_1.publicUserSelect,
        });
        return {
            user: (0, users_service_1.serializeUser)(user),
            token: await this.signToken(user),
        };
    }
    async verifyEmail(userId, code) {
        const record = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!record)
            throw new common_1.UnauthorizedException('Unauthorized');
        if (record.isVerified) {
            throw new common_1.BadRequestException('Email is already verified');
        }
        const valid = record.verificationToken !== null &&
            record.verificationToken === code &&
            record.verificationTokenExpiresAt !== null &&
            record.verificationTokenExpiresAt.getTime() > Date.now();
        if (!valid) {
            throw new common_1.BadRequestException('Invalid or expired verification code');
        }
        const user = await this.prisma.user.update({
            where: { id: userId },
            data: {
                isVerified: true,
                verificationToken: null,
                verificationTokenExpiresAt: null,
            },
            select: users_service_1.publicUserSelect,
        });
        void this.mail.sendWelcomeEmail(user.email, user.username);
        return (0, users_service_1.serializeUser)(user);
    }
    async resendVerification(userId) {
        const record = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!record)
            throw new common_1.UnauthorizedException('Unauthorized');
        if (record.isVerified) {
            throw new common_1.BadRequestException('Email is already verified');
        }
        if (record.verificationTokenExpiresAt) {
            const issuedAt = record.verificationTokenExpiresAt.getTime() - VERIFICATION_TTL_MS;
            if (Date.now() - issuedAt < RESEND_COOLDOWN_MS) {
                throw new common_1.HttpException('Please wait a minute before requesting another code.', common_1.HttpStatus.TOO_MANY_REQUESTS);
            }
        }
        const code = this.generateCode();
        await this.prisma.user.update({
            where: { id: userId },
            data: {
                verificationToken: code,
                verificationTokenExpiresAt: new Date(Date.now() + VERIFICATION_TTL_MS),
            },
        });
        void this.mail.sendVerificationEmail(record.email, record.username, code);
    }
    signToken(user) {
        return this.jwt.signAsync({
            id: user.id,
            email: user.email,
            username: user.username,
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        mail_service_1.MailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map