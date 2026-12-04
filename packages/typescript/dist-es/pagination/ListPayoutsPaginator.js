import { createPaginator } from "@smithy/core";
import { ListPayoutsCommand } from "../commands/ListPayoutsCommand";
import { StediClient } from "../StediClient";
export const paginateListPayouts = createPaginator(StediClient, ListPayoutsCommand, "pageToken", "nextPageToken", "pageSize");
