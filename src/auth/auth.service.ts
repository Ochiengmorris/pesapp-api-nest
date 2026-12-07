import {
  BadRequestException,
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomInt } from 'crypto';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { publicUserSelect, serializeUser } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

const SALT_ROUNDS = 12;
const VERIFICATION_TTL_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly mail: MailService,
  ) {}

  private generateCode() {
    return randomInt(100000, 1000000).toString();
  }

  async register(dto: RegisterDto) {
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
      const field =
        existing.email === dto.email
          ? 'email'
          : existing.username === dto.username
            ? 'username'
            : 'phone';
      throw new ConflictException(`The ${field} is already in use.`);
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
      select: publicUserSelect,
    });

    // Not awaited: a slow or failing mail provider must not block signup.
    void this.mail.sendVerificationEmail(user.email, user.username, verificationToken);

    return {
      user: serializeUser(user),
      token: await this.signToken(user),
    };
  }

  async login(dto: LoginDto) {
    const record = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    const ok = record && (await bcrypt.compare(dto.password, record.password));
    if (!record || !ok) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: record.id },
      select: publicUserSelect,
    });

    return {
      user: serializeUser(user),
      token: await this.signToken(user),
    };
  }

  async verifyEmail(userId: string, code: string) {
    const record = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!record) throw new UnauthorizedException('Unauthorized');

    if (record.isVerified) {
      throw new BadRequestException('Email is already verified');
    }

    const valid =
      record.verificationToken !== null &&
      record.verificationToken === code &&
      record.verificationTokenExpiresAt !== null &&
      record.verificationTokenExpiresAt.getTime() > Date.now();

    if (!valid) {
      throw new BadRequestException('Invalid or expired verification code');
    }

    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        isVerified: true,
        verificationToken: null,
        verificationTokenExpiresAt: null,
      },
      select: publicUserSelect,
    });

    void this.mail.sendWelcomeEmail(user.email, user.username);

    return serializeUser(user);
  }

  async resendVerification(userId: string) {
    const record = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!record) throw new UnauthorizedException('Unauthorized');

    if (record.isVerified) {
      throw new BadRequestException('Email is already verified');
    }

    if (record.verificationTokenExpiresAt) {
      const issuedAt =
        record.verificationTokenExpiresAt.getTime() - VERIFICATION_TTL_MS;
      if (Date.now() - issuedAt < RESEND_COOLDOWN_MS) {
        throw new HttpException(
          'Please wait a minute before requesting another code.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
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

  private signToken(user: { id: string; email: string; username: string }) {
    return this.jwt.signAsync({
      id: user.id,
      email: user.email,
      username: user.username,
    });
  }
}