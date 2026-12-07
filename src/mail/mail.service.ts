import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailtrapClient } from 'mailtrap';
import { verificationEmailHtml, welcomeEmailHtml } from './templates';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly client: MailtrapClient | null;
  private readonly sender: { email: string; name: string };

  constructor(config: ConfigService) {
    const token = config.get<string>('MAILTRAP_TOKEN');
    const endpoint = config.get<string>('MAILTRAP_ENDPOINT');

    this.client = token
      ? new MailtrapClient({ token, ...(endpoint ? { endpoint } : {}) })
      : null;

    this.sender = {
      email: config.get<string>('MAIL_FROM_EMAIL') ?? 'mailtrap@demomailtrap.com',
      name: config.get<string>('MAIL_FROM_NAME') ?? 'Pesapp',
    };

    if (!this.client) {
      this.logger.warn('MAILTRAP_TOKEN not set: emails will be logged, not sent.');
    }
  }

  async sendVerificationEmail(email: string, name: string, code: string) {
    if (!this.client) {
      this.logger.log(`[dev] verification code for ${email}: ${code}`);
      return;
    }
    await this.send({
      to: email,
      subject: 'Verify your email',
      html: verificationEmailHtml(name, code),
      category: 'Email Verification',
    });
  }

  async sendWelcomeEmail(email: string, name: string) {
    if (!this.client) {
      this.logger.log(`[dev] welcome email for ${email}`);
      return;
    }
    await this.send({
      to: email,
      subject: 'Welcome to Pesapp!',
      html: welcomeEmailHtml(name),
      category: 'Welcome',
    });
  }

  private async send(msg: {
    to: string;
    subject: string;
    html: string;
    category: string;
  }) {
    try {
      await this.client!.send({
        from: this.sender,
        to: [{ email: msg.to }],
        subject: msg.subject,
        html: msg.html,
        category: msg.category,
      });
    } catch (err) {
      this.logger.error(`Failed to send "${msg.subject}" to ${msg.to}`, err as Error);
    }
  }
}