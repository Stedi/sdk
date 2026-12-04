"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListPaymentsCommand = void 0;
const commandBuilder_1 = require("../commandBuilder");
const schemas_0_1 = require("../schemas/schemas_0");
class ListPaymentsCommand extends (0, commandBuilder_1.command)(commandBuilder_1._ep3, commandBuilder_1._mw0, "ListPayments", schemas_0_1.ListPayments$) {
}
exports.ListPaymentsCommand = ListPaymentsCommand;
