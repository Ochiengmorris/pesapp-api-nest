import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SavePushTokenDto } from './dto/save-push-token.dto';
import { NotificationsService } from './notifications.service';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Post('pushtoken')
  @HttpCode(200)
  async saveToken(
    @CurrentUser('id') userId: string,
    @Body() dto: SavePushTokenDto,
  ) {
    await this.notifications.saveToken(userId, dto.token);
    return { message: 'Push token saved/updated successfully' };
  }
}