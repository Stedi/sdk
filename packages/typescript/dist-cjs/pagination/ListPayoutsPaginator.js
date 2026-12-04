"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListPayouts = void 0;
const core_1 = require("@smithy/core");
const ListPayoutsCommand_1 = require("../commands/ListPayoutsCommand");
const StediClient_1 = require("../StediClient");
exports.paginateListPayouts = (0, core_1.createPaginator)(StediClient_1.StediClient, ListPayoutsCommand_1.ListPayoutsCommand, "pageToken", "nextPageToken", "pageSize");
