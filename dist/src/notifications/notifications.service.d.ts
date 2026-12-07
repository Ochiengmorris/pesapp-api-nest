import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
export declare class NotificationsService {
    private readonly prisma;
    private readonly logger;
    private readonly expo;
    constructor(prisma: PrismaService, config: ConfigService);
    saveToken(userId: string, token: string): Promise<void>;
    sendToUser(userId: string, body: string, data?: Record<string, unknown>): Promise<void>;
}
