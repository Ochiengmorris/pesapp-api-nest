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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const finance_dto_1 = require("./dto/finance.dto");
const finance_service_1 = require("./finance.service");
let FinanceController = class FinanceController {
    finance;
    constructor(finance) {
        this.finance = finance;
    }
    sendMoney(userId, dto) {
        return this.finance.sendMoney(userId, dto);
    }
    requestMoney(userId, dto) {
        return this.finance.requestMoney(userId, dto);
    }
    approve(userId, dto) {
        return this.finance.approveTransaction(userId, dto.transactionId);
    }
    reject(userId, dto) {
        return this.finance.rejectTransaction(userId, dto.transactionId);
    }
    deposit(userId, dto) {
        return this.finance.deposit(userId, dto);
    }
    transactions(userId) {
        return this.finance.fetchTransactions(userId);
    }
};
exports.FinanceController = FinanceController;
__decorate([
    (0, common_1.Post)('send-money'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, finance_dto_1.SendMoneyDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "sendMoney", null);
__decorate([
    (0, common_1.Post)('request-money'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, finance_dto_1.RequestMoneyDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "requestMoney", null);
__decorate([
    (0, common_1.Post)('approve-transaction'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, finance_dto_1.TransactionActionDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "approve", null);
__decorate([
    (0, common_1.Post)('reject-transaction'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, finance_dto_1.TransactionActionDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "reject", null);
__decorate([
    (0, common_1.Post)('deposit'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, finance_dto_1.DepositDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "deposit", null);
__decorate([
    (0, common_1.Get)('transactions'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "transactions", null);
exports.FinanceController = FinanceController = __decorate([
    (0, common_1.Controller)('finance'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [finance_service_1.FinanceService])
], FinanceController);
//# sourceMappingURL=finance.controller.js.map