// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  SearchBillingEntitiesCommand,
  SearchBillingEntitiesCommandInput,
  SearchBillingEntitiesCommandOutput,
} from "../commands/SearchBillingEntitiesCommand";
import { StediClient } from "../StediClient";
import type { StediPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchBillingEntities: (
  config: StediPaginationConfiguration,
  input: SearchBillingEntitiesCommandInput,
  ...rest: any[]
) => Paginator<SearchBillingEntitiesCommandOutput> = createPaginator<
  StediPaginationConfiguration,
  SearchBillingEntitiesCommandInput,
  SearchBillingEntitiesCommandOutput
>(StediClient, SearchBillingEntitiesCommand, "pageToken", "nextPageToken", "pageSize");
