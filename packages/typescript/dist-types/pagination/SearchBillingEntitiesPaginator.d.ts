import type { Paginator } from "@smithy/types";
import { SearchBillingEntitiesCommandInput, SearchBillingEntitiesCommandOutput } from "../commands/SearchBillingEntitiesCommand";
import type { StediPaginationConfiguration } from "./Interfaces";
/**
 * @public
 */
export declare const paginateSearchBillingEntities: (config: StediPaginationConfiguration, input: SearchBillingEntitiesCommandInput, ...rest: any[]) => Paginator<SearchBillingEntitiesCommandOutput>;
