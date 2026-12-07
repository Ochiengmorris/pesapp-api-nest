import { SavePushTokenDto } from './dto/save-push-token.dto';
import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notifications;
    constructor(notifications: NotificationsService);
    saveToken(userId: string, dto: SavePushTokenDto): Promise<{
        message: string;
    }>;
}
