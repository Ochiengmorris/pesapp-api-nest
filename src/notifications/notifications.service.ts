import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Expo } from 'expo-server-sdk';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly expo: Expo;

  constructor(
    private readonly prisma: PrismaService,
    config: ConfigService,
  ) {
    this.expo = new Expo({
      accessToken: config.get<string>('EXPO_ACCESS_TOKEN') || undefined,
    });
  }

  /** Save (or replace) the push token for a user. */
  async saveToken(userId: string, token: string) {
    if (!Expo.isExpoPushToken(token)) {
      throw new BadRequestException('Invalid Expo push token');
    }

    await this.prisma.$transaction([
      // A device belongs to whoever logged in last.
      this.prisma.pushToken.deleteMany({
        where: { expoPushToken: token, NOT: { userId } },
      }),
      this.prisma.pushToken.upsert({
        where: { userId },
        create: { userId, expoPushToken: token },
        update: { expoPushToken: token },
      }),
    ]);
  }

  /**
   * Send a push notification to a user. Never throws:
   * a failed notification must not break the request that triggered it.
   */
  async sendToUser(
    userId: string,
    body: string,
    data: Record<string, unknown> = {},
  ) {
    try {
      const record = await this.prisma.pushToken.findUnique({
        where: { userId },
      });
      if (!record) return;

      const token = record.expoPushToken;
      if (!Expo.isExpoPushToken(token)) {
        this.logger.warn(`Stored token for user ${userId} is not a valid Expo token`);
        return;
      }

      const tickets = await this.expo.sendPushNotificationsAsync([
        { to: token, title: 'Pesapp', sound: 'default', body, data },
      ]);

      for (const ticket of tickets) {
        if (
          ticket.status === 'error' &&
          ticket.details?.error === 'DeviceNotRegistered'
        ) {
          await this.prisma.pushToken.deleteMany({
            where: { userId, expoPushToken: token },
          });
          this.logger.log(`Removed dead push token for user ${userId}`);
        } else if (ticket.status === 'error') {
          this.logger.warn(`Expo error for user ${userId}: ${ticket.message}`);
        }
      }
    } catch (err) {
      this.logger.error(`Failed to send push to user ${userId}`, err as Error);
    }
  }
}