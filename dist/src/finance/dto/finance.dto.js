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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepositDto = exports.TransactionActionDto = exports.RequestMoneyDto = exports.SendMoneyDto = exports.AmountDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const trim = ({ value }) => typeof value === 'string' ? value.trim() : value;
class AmountDto {
    amount;
    static _OPENAPI_METADATA_FACTORY() {
        return { amount: { required: true, type: () => Number, maximum: 1000000, minimum: 1 } };
    }
}
exports.AmountDto = AmountDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'amount must have at most 2 decimal places' }),
    (0, class_validator_1.IsPositive)({ message: 'amount must be greater than 0' }),
    (0, class_validator_1.Max)(1_000_000, { message: 'amount is too large' }),
    __metadata("design:type", Number)
], AmountDto.prototype, "amount", void 0);
class SendMoneyDto extends AmountDto {
    receiverPhone;
    transactionType;
    description;
    static _OPENAPI_METADATA_FACTORY() {
        return { receiverPhone: { required: true, type: () => String }, transactionType: { required: true, type: () => String, maxLength: 50 }, description: { required: false, type: () => String, maxLength: 255 } };
    }
}
exports.SendMoneyDto = SendMoneyDto;
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'receiverPhone is required' }),
    __metadata("design:type", String)
], SendMoneyDto.prototype, "receiverPhone", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'transactionType is required' }),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], SendMoneyDto.prototype, "transactionType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], SendMoneyDto.prototype, "description", void 0);
class RequestMoneyDto extends AmountDto {
    senderPhone;
    transactionType;
    description;
    static _OPENAPI_METADATA_FACTORY() {
        return { senderPhone: { required: true, type: () => String }, transactionType: { required: true, type: () => String, maxLength: 50 }, description: { required: false, type: () => String, maxLength: 255 } };
    }
}
exports.RequestMoneyDto = RequestMoneyDto;
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'senderPhone is required' }),
    __metadata("design:type", String)
], RequestMoneyDto.prototype, "senderPhone", void 0);
__decorate([
    (0, class_transformer_1.Transform)(trim),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'transactionType is required' }),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], RequestMoneyDto.prototype, "transactionType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], RequestMoneyDto.prototype, "description", void 0);
class TransactionActionDto {
    transactionId;
    static _OPENAPI_METADATA_FACTORY() {
        return { transactionId: { required: true, type: () => String, format: "uuid" } };
    }
}
exports.TransactionActionDto = TransactionActionDto;
__decorate([
    (0, class_validator_1.IsUUID)('all', { message: 'transactionId must be a valid id' }),
    __metadata("design:type", String)
], TransactionActionDto.prototype, "transactionId", void 0);
class DepositDto extends AmountDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.DepositDto = DepositDto;
//# sourceMappingURL=finance.dto.js.map