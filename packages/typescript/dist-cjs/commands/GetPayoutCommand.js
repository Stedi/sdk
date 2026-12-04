"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPayoutCommand = void 0;
const commandBuilder_1 = require("../commandBuilder");
const schemas_0_1 = require("../schemas/schemas_0");
class GetPayoutCommand extends (0, commandBuilder_1.command)(commandBuilder_1._ep3, commandBuilder_1._mw0, "GetPayout", schemas_0_1.GetPayout$) {
}
exports.GetPayoutCommand = GetPayoutCommand;
