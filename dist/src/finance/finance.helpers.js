"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.txInclude = exports.generateReferenceId = void 0;
exports.serializeTransaction = serializeTransaction;
const crypto_1 = require("crypto");
const generateReferenceId = () => `txn_${Date.now()}_${(0, crypto_1.randomBytes)(4).toString('hex')}`;
exports.generateReferenceId = generateReferenceId;
exports.txInclude = {
    sender: { select: { id: true, email: true, username: true } },
    receiver: { select: { id: true, email: true, username: true } },
};
function serializeTransaction(t) {
    return {
        ...t,
        amount: t.amount.toNumber(),
        status: t.status.toLowerCase(),
    };
}
//# sourceMappingURL=finance.helpers.js.map