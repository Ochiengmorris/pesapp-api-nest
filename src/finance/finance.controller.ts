import { Body, Controller, Get, HttpCode, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  DepositDto,
  RequestMoneyDto,
  SendMoneyDto,
  TransactionActionDto,
} from './dto/finance.dto';
import { FinanceService } from './finance.service';

@Controller('finance')
@UseGuards(JwtAuthGuard)
export class FinanceController {
  constructor(private readonly finance: FinanceService) {}

  @Post('send-money')
  @HttpCode(200)
  sendMoney(@CurrentUser('id') userId: string, @Body() dto: SendMoneyDto) {
    return this.finance.sendMoney(userId, dto);
  }

  @Post('request-money')
  @HttpCode(200)
  requestMoney(@CurrentUser('id') userId: string, @Body() dto: RequestMoneyDto) {
    return this.finance.requestMoney(userId, dto);
  }

  @Post('approve-transaction')
  @HttpCode(200)
  approve(@CurrentUser('id') userId: string, @Body() dto: TransactionActionDto) {
    return this.finance.approveTransaction(userId, dto.transactionId);
  }

  @Post('reject-transaction')
  @HttpCode(200)
  reject(@CurrentUser('id') userId: string, @Body() dto: TransactionActionDto) {
    return this.finance.rejectTransaction(userId, dto.transactionId);
  }

  @Post('deposit')
  @HttpCode(200)
  deposit(@CurrentUser('id') userId: string, @Body() dto: DepositDto) {
    return this.finance.deposit(userId, dto);
  }

  @Get('transactions')
  transactions(@CurrentUser('id') userId: string) {
    return this.finance.fetchTransactions(userId);
  }
}