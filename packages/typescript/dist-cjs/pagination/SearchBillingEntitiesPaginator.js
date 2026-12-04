"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateSearchBillingEntities = void 0;
const core_1 = require("@smithy/core");
const SearchBillingEntitiesCommand_1 = require("../commands/SearchBillingEntitiesCommand");
const StediClient_1 = require("../StediClient");
exports.paginateSearchBillingEntities = (0, core_1.createPaginator)(StediClient_1.StediClient, SearchBillingEntitiesCommand_1.SearchBillingEntitiesCommand, "pageToken", "nextPageToken", "pageSize");
