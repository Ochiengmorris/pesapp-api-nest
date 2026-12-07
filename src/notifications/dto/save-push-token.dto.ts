import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class SavePushTokenDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'token is required' })
  token: string;
}