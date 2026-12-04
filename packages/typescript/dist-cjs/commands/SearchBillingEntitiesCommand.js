"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchBillingEntitiesCommand = void 0;
const commandBuilder_1 = require("../commandBuilder");
const schemas_0_1 = require("../schemas/schemas_0");
class SearchBillingEntitiesCommand extends (0, commandBuilder_1.command)(commandBuilder_1._ep3, commandBuilder_1._mw0, "SearchBillingEntities", schemas_0_1.SearchBillingEntities$) {
}
exports.SearchBillingEntitiesCommand = SearchBillingEntitiesCommand;
