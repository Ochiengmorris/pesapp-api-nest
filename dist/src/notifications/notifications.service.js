"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const expo_server_sdk_1 = require("expo-server-sdk");
const prisma_service_1 = require("../prisma/prisma.service");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    prisma;
    logger = new common_1.Logger(NotificationsService_1.name);
    expo;
    constructor(prisma, config) {
        this.prisma = prisma;
        this.expo = new expo_server_sdk_1.Expo({
            accessToken: config.get('EXPO_ACCESS_TOKEN') || undefined,
        });
    }
    async saveToken(userId, token) {
        if (!expo_server_sdk_1.Expo.isExpoPushToken(token)) {
            throw new common_1.BadRequestException('Invalid Expo push token');
        }
        await this.prisma.$transaction([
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
    async sendToUser(userId, body, data = {}) {
        try {
            const record = await this.prisma.pushToken.findUnique({
                where: { userId },
            });
            if (!record)
                return;
            const token = record.expoPushToken;
            if (!expo_server_sdk_1.Expo.isExpoPushToken(token)) {
                this.logger.warn(`Stored token for user ${userId} is not a valid Expo token`);
                return;
            }
            const tickets = await this.expo.sendPushNotificationsAsync([
                { to: token, title: 'Pesapp', sound: 'default', body, data },
            ]);
            for (const ticket of tickets) {
                if (ticket.status === 'error' &&
                    ticket.details?.error === 'DeviceNotRegistered') {
                    await this.prisma.pushToken.deleteMany({
                        where: { userId, expoPushToken: token },
                    });
                    this.logger.log(`Removed dead push token for user ${userId}`);
                }
                else if (ticket.status === 'error') {
                    this.logger.warn(`Expo error for user ${userId}: ${ticket.message}`);
                }
            }
        }
        catch (err) {
            this.logger.error(`Failed to send push to user ${userId}`, err);
        }
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map