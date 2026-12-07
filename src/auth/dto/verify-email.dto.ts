import { Transform } from 'class-transformer';
import { IsNumberString, Length } from 'class-validator';

export class VerifyEmailDto {
  @Transform(({ value }) =>
    typeof value === 'number' ? String(value) : value?.toString().trim(),
  )
  @IsNumberString({ no_symbols: true }, { message: 'code must be numeric' })
  @Length(6, 6, { message: 'code must be 6 digits' })
  code: string;
}