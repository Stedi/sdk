"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stedi = void 0;
const client_1 = require("@smithy/core/client");
const CreateEligibilityCheckCommand_1 = require("./commands/CreateEligibilityCheckCommand");
const CreateEventDestinationCommand_1 = require("./commands/CreateEventDestinationCommand");
const CreateProfessionalClaimSubmissionCommand_1 = require("./commands/CreateProfessionalClaimSubmissionCommand");
const DeleteEventDestinationCommand_1 = require("./commands/DeleteEventDestinationCommand");
const GetBillingEntityCommand_1 = require("./commands/GetBillingEntityCommand");
const GetClaimCommand_1 = require("./commands/GetClaimCommand");
const GetClaimTimelineCommand_1 = require("./commands/GetClaimTimelineCommand");
const GetEventDestinationCommand_1 = require("./commands/GetEventDestinationCommand");
const GetEventDestinationEventCommand_1 = require("./commands/GetEventDestinationEventCommand");
const GetEventDestinationSecretCommand_1 = require("./commands/GetEventDestinationSecretCommand");
const GetPaymentCommand_1 = require("./commands/GetPaymentCommand");
const GetPayoutCommand_1 = require("./commands/GetPayoutCommand");
const GetProfessionalClaimSubmissionCommand_1 = require("./commands/GetProfessionalClaimSubmissionCommand");
const ListClaimsCommand_1 = require("./commands/ListClaimsCommand");
const ListEventDestinationEventsCommand_1 = require("./commands/ListEventDestinationEventsCommand");
const ListEventDestinationsCommand_1 = require("./commands/ListEventDestinationsCommand");
const ListPaymentsCommand_1 = require("./commands/ListPaymentsCommand");
const ListPayoutsCommand_1 = require("./commands/ListPayoutsCommand");
const RotateEventDestinationSecretCommand_1 = require("./commands/RotateEventDestinationSecretCommand");
const SearchBillingEntitiesCommand_1 = require("./commands/SearchBillingEntitiesCommand");
const UpdateEventDestinationCommand_1 = require("./commands/UpdateEventDestinationCommand");
const ValidateProfessionalClaimSubmissionCommand_1 = require("./commands/ValidateProfessionalClaimSubmissionCommand");
const GetClaimTimelinePaginator_1 = require("./pagination/GetClaimTimelinePaginator");
const ListClaimsPaginator_1 = require("./pagination/ListClaimsPaginator");
const ListEventDestinationEventsPaginator_1 = require("./pagination/ListEventDestinationEventsPaginator");
const ListEventDestinationsPaginator_1 = require("./pagination/ListEventDestinationsPaginator");
const ListPaymentsPaginator_1 = require("./pagination/ListPaymentsPaginator");
const ListPayoutsPaginator_1 = require("./pagination/ListPayoutsPaginator");
const SearchBillingEntitiesPaginator_1 = require("./pagination/SearchBillingEntitiesPaginator");
const StediClient_1 = require("./StediClient");
const commands = {
    CreateProfessionalClaimSubmissionCommand: CreateProfessionalClaimSubmissionCommand_1.CreateProfessionalClaimSubmissionCommand,
    GetProfessionalClaimSubmissionCommand: GetProfessionalClaimSubmissionCommand_1.GetProfessionalClaimSubmissionCommand,
    ValidateProfessionalClaimSubmissionCommand: ValidateProfessionalClaimSubmissionCommand_1.ValidateProfessionalClaimSubmissionCommand,
    GetClaimCommand: GetClaimCommand_1.GetClaimCommand,
    GetClaimTimelineCommand: GetClaimTimelineCommand_1.GetClaimTimelineCommand,
    ListClaimsCommand: ListClaimsCommand_1.ListClaimsCommand,
    CreateEligibilityCheckCommand: CreateEligibilityCheckCommand_1.CreateEligibilityCheckCommand,
    CreateEventDestinationCommand: CreateEventDestinationCommand_1.CreateEventDestinationCommand,
    DeleteEventDestinationCommand: DeleteEventDestinationCommand_1.DeleteEventDestinationCommand,
    GetEventDestinationCommand: GetEventDestinationCommand_1.GetEventDestinationCommand,
    GetEventDestinationEventCommand: GetEventDestinationEventCommand_1.GetEventDestinationEventCommand,
    GetEventDestinationSecretCommand: GetEventDestinationSecretCommand_1.GetEventDestinationSecretCommand,
    ListEventDestinationEventsCommand: ListEventDestinationEventsCommand_1.ListEventDestinationEventsCommand,
    ListEventDestinationsCommand: ListEventDestinationsCommand_1.ListEventDestinationsCommand,
    RotateEventDestinationSecretCommand: RotateEventDestinationSecretCommand_1.RotateEventDestinationSecretCommand,
    UpdateEventDestinationCommand: UpdateEventDestinationCommand_1.UpdateEventDestinationCommand,
    GetBillingEntityCommand: GetBillingEntityCommand_1.GetBillingEntityCommand,
    GetPaymentCommand: GetPaymentCommand_1.GetPaymentCommand,
    GetPayoutCommand: GetPayoutCommand_1.GetPayoutCommand,
    ListPaymentsCommand: ListPaymentsCommand_1.ListPaymentsCommand,
    ListPayoutsCommand: ListPayoutsCommand_1.ListPayoutsCommand,
    SearchBillingEntitiesCommand: SearchBillingEntitiesCommand_1.SearchBillingEntitiesCommand,
};
const paginators = {
    paginateGetClaimTimeline: GetClaimTimelinePaginator_1.paginateGetClaimTimeline,
    paginateListClaims: ListClaimsPaginator_1.paginateListClaims,
    paginateListEventDestinationEvents: ListEventDestinationEventsPaginator_1.paginateListEventDestinationEvents,
    paginateListEventDestinations: ListEventDestinationsPaginator_1.paginateListEventDestinations,
    paginateListPayments: ListPaymentsPaginator_1.paginateListPayments,
    paginateListPayouts: ListPayoutsPaginator_1.paginateListPayouts,
    paginateSearchBillingEntities: SearchBillingEntitiesPaginator_1.paginateSearchBillingEntities,
};
class Stedi extends StediClient_1.StediClient {
}
exports.Stedi = Stedi;
(0, client_1.createAggregatedClient)(commands, Stedi, { paginators });
