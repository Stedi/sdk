import type { Paginator } from "@smithy/types";
import { ListPayoutsCommandInput, ListPayoutsCommandOutput } from "../commands/ListPayoutsCommand";
import type { StediPaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListPayouts: (config: StediPaginationConfiguration, input: ListPayoutsCommandInput, ...rest: any[]) => Paginator<ListPayoutsCommandOutput>;
