"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginateListPayments = void 0;
const core_1 = require("@smithy/core");
const ListPaymentsCommand_1 = require("../commands/ListPaymentsCommand");
const StediClient_1 = require("../StediClient");
exports.paginateListPayments = (0, core_1.createPaginator)(StediClient_1.StediClient, ListPaymentsCommand_1.ListPaymentsCommand, "pageToken", "nextPageToken", "pageSize");
