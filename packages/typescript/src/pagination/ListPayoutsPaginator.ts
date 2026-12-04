// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { ListPayoutsCommand, ListPayoutsCommandInput, ListPayoutsCommandOutput } from "../commands/ListPayoutsCommand";
import { StediClient } from "../StediClient";
import type { StediPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPayouts: (
  config: StediPaginationConfiguration,
  input: ListPayoutsCommandInput,
  ...rest: any[]
) => Paginator<ListPayoutsCommandOutput> = createPaginator<
  StediPaginationConfiguration,
  ListPayoutsCommandInput,
  ListPayoutsCommandOutput
>(StediClient, ListPayoutsCommand, "pageToken", "nextPageToken", "pageSize");
