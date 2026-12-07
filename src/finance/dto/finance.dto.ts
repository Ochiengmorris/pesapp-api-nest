import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Max,
  MaxLength,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class AmountDto {
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'amount must have at most 2 decimal places' })
  @IsPositive({ message: 'amount must be greater than 0' })
  @Max(1_000_000, { message: 'amount is too large' })
  amount: number;
}

export class SendMoneyDto extends AmountDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'receiverPhone is required' })
  receiverPhone: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'transactionType is required' })
  @MaxLength(50)
  transactionType: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}

export class RequestMoneyDto extends AmountDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'senderPhone is required' })
  senderPhone: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty({ message: 'transactionType is required' })
  @MaxLength(50)
  transactionType: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}

export class TransactionActionDto {
  @IsUUID('all', { message: 'transactionId must be a valid id' })
  transactionId: string;
}

export class DepositDto extends AmountDto {}