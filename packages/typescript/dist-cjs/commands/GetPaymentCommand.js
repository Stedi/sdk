"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentCommand = void 0;
const commandBuilder_1 = require("../commandBuilder");
const schemas_0_1 = require("../schemas/schemas_0");
class GetPaymentCommand extends (0, commandBuilder_1.command)(commandBuilder_1._ep3, commandBuilder_1._mw0, "GetPayment", schemas_0_1.GetPayment$) {
}
exports.GetPaymentCommand = GetPaymentCommand;
