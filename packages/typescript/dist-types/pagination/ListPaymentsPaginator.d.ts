import type { Paginator } from "@smithy/types";
import { ListPaymentsCommandInput, ListPaymentsCommandOutput } from "../commands/ListPaymentsCommand";
import type { StediPaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateListPayments: (config: StediPaginationConfiguration, input: ListPaymentsCommandInput, ...rest: any[]) => Paginator<ListPaymentsCommandOutput>;
