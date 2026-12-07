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
var MailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mailtrap_1 = require("mailtrap");
const templates_1 = require("./templates");
let MailService = MailService_1 = class MailService {
    logger = new common_1.Logger(MailService_1.name);
    client;
    sender;
    constructor(config) {
        const token = config.get('MAILTRAP_TOKEN');
        const endpoint = config.get('MAILTRAP_ENDPOINT');
        this.client = token
            ? new mailtrap_1.MailtrapClient({ token, ...(endpoint ? { endpoint } : {}) })
            : null;
        this.sender = {
            email: config.get('MAIL_FROM_EMAIL') ?? 'mailtrap@demomailtrap.com',
            name: config.get('MAIL_FROM_NAME') ?? 'Pesapp',
        };
        if (!this.client) {
            this.logger.warn('MAILTRAP_TOKEN not set: emails will be logged, not sent.');
        }
    }
    async sendVerificationEmail(email, name, code) {
        if (!this.client) {
            this.logger.log(`[dev] verification code for ${email}: ${code}`);
            return;
        }
        await this.send({
            to: email,
            subject: 'Verify your email',
            html: (0, templates_1.verificationEmailHtml)(name, code),
            category: 'Email Verification',
        });
    }
    async sendWelcomeEmail(email, name) {
        if (!this.client) {
            this.logger.log(`[dev] welcome email for ${email}`);
            return;
        }
        await this.send({
            to: email,
            subject: 'Welcome to Pesapp!',
            html: (0, templates_1.welcomeEmailHtml)(name),
            category: 'Welcome',
        });
    }
    async send(msg) {
        try {
            await this.client.send({
                from: this.sender,
                to: [{ email: msg.to }],
                subject: msg.subject,
                html: msg.html,
                category: msg.category,
            });
        }
        catch (err) {
            this.logger.error(`Failed to send "${msg.subject}" to ${msg.to}`, err);
        }
    }
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MailService);
//# sourceMappingURL=mail.service.js.map