import { createPaginator } from "@smithy/core";
import { SearchBillingEntitiesCommand, } from "../commands/SearchBillingEntitiesCommand";
import { StediClient } from "../StediClient";
export const paginateSearchBillingEntities = createPaginator(StediClient, SearchBillingEntitiesCommand, "pageToken", "nextPageToken", "pageSize");
