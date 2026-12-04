import { createPaginator } from "@smithy/core";
import { ListPaymentsCommand, } from "../commands/ListPaymentsCommand";
import { StediClient } from "../StediClient";
export const paginateListPayments = createPaginator(StediClient, ListPaymentsCommand, "pageToken", "nextPageToken", "pageSize");
