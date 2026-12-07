import { ConfigService } from '@nestjs/config';
export declare class MailService {
    private readonly logger;
    private readonly client;
    private readonly sender;
    constructor(config: ConfigService);
    sendVerificationEmail(email: string, name: string, code: string): Promise<void>;
    sendWelcomeEmail(email: string, name: string): Promise<void>;
    private send;
}
