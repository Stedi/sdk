// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListPaymentsCommand,
  ListPaymentsCommandInput,
  ListPaymentsCommandOutput,
} from "../commands/ListPaymentsCommand";
import { StediClient } from "../StediClient";
import type { StediPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPayments: (
  config: StediPaginationConfiguration,
  input: ListPaymentsCommandInput,
  ...rest: any[]
) => Paginator<ListPaymentsCommandOutput> = createPaginator<
  StediPaginationConfiguration,
  ListPaymentsCommandInput,
  ListPaymentsCommandOutput
>(StediClient, ListPaymentsCommand, "pageToken", "nextPageToken", "pageSize");
