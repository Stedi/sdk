"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bdd = void 0;
const endpoints_1 = require("@smithy/core/endpoints");
const a = "stringEquals", b = { "ref": "Endpoint" }, c = { "ref": "ServiceComponent" }, d = {};
const _data = {
    conditions: [
        ["isSet", [b]],
        [a, [c, "EventsService"]],
        [a, [c, "SdkClaimsService"]],
        [a, [c, "SdkEligibilityCheckService"]],
        [a, [c, "Treasury"]]
    ],
    results: [
        [-1],
        [b, d],
        ["https://events.us.stedi.com", d],
        ["https://claims.us.stedi.com", d],
        ["https://healthcare.us.stedi.com", d],
        ["https://treasury.us.stedi.com", d],
        [-1, "Unknown ServiceComponent"]
    ]
};
const root = 2;
const r = 100_000_000;
const nodes = new Int32Array([
    -1, 1, -1,
    0, r + 1, 3,
    1, r + 2, 4,
    2, r + 3, 5,
    3, r + 4, 6,
    4, r + 5, r + 6,
]);
exports.bdd = endpoints_1.BinaryDecisionDiagram.from(nodes, root, _data.conditions, _data.results);
