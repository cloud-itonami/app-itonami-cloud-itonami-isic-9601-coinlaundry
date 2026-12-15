import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9601-coinlaundry under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWashMachine = defineObject({
  apiName: "WashMachine",
  displayName: "Wash Machine",
  pluralDisplayName: "Wash Machines",
  description: "A physical coin-operated washing or drying machine installed at the facility.",
  primaryKeyPropertyApiName: "machineId",
  titlePropertyApiName: "machineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    machineId: str(),
    machineType: str(),
    capacityKg: dbl(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    installLocation: str(),
    cycleId: str(),
    logId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoinToken = defineObject({
  apiName: "CoinToken",
  displayName: "Coin Token",
  pluralDisplayName: "Coin Tokens",
  description: "A physical or digital token inserted by a user to activate a wash machine.",
  primaryKeyPropertyApiName: "tokenId",
  titlePropertyApiName: "tokenId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tokenId: str(),
    denominationYen: int(),
    tokenType: str(),
    issuedAt: ts(),
    isRedeemed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWashCycle = defineObject({
  apiName: "WashCycle",
  displayName: "Wash Cycle",
  pluralDisplayName: "Wash Cycles",
  description: "A single wash or dry cycle executed on a machine, tracked from start to completion.",
  primaryKeyPropertyApiName: "cycleId",
  titlePropertyApiName: "cycleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cycleId: str(),
    startedAt: ts(),
    completedAt: ts(),
    selectedProgram: str(),
    status: str(),
    durationMinutes: int(),
    tokenId: str(),
    revenueId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaundryFacility = defineObject({
  apiName: "LaundryFacility",
  displayName: "Laundry Facility",
  pluralDisplayName: "Laundry Facilitys",
  description: "The physical coin-operated laundry location containing multiple machines.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    address: str(),
    totalMachines: int(),
    openedAt: ts(),
    isAcceptingNewTokens: bool(),
    machineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceLog = defineObject({
  apiName: "MaintenanceLog",
  displayName: "Maintenance Log",
  pluralDisplayName: "Maintenance Logs",
  description: "A record of maintenance or repair activity performed on a wash machine.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    performedAt: ts(),
    maintenanceType: str(),
    notes: str(),
    costYen: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevenueRecord = defineObject({
  apiName: "RevenueRecord",
  displayName: "Revenue Record",
  pluralDisplayName: "Revenue Records",
  description: "Aggregated or individual revenue entry from coin/token redemption at a facility.",
  primaryKeyPropertyApiName: "revenueId",
  titlePropertyApiName: "revenueId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revenueId: str(),
    recordedAt: ts(),
    amountYen: int(),
    paymentMethod: str(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMachineInstalledAtFacility = defineLink({
  apiName: "machineInstalledAtFacility",
  one: {
    object: objWashMachine,
    metadata: {
      apiName: "installedMachines",
      displayName: "installedMachines",
      pluralDisplayName: "installedMachines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaundryFacility,
    metadata: {
      apiName: "hostingFacility",
      displayName: "hostingFacility",
      pluralDisplayName: "hostingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "machineId",
});

export const linkCycleRunOnMachine = defineLink({
  apiName: "cycleRunOnMachine",
  one: {
    object: objWashCycle,
    metadata: {
      apiName: "executedCycles",
      displayName: "executedCycles",
      pluralDisplayName: "executedCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashMachine,
    metadata: {
      apiName: "operatingMachine",
      displayName: "operatingMachine",
      pluralDisplayName: "operatingMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cycleId",
});

export const linkTokenRedeemedForCycle = defineLink({
  apiName: "tokenRedeemedForCycle",
  one: {
    object: objCoinToken,
    metadata: {
      apiName: "redeemingCycles",
      displayName: "redeemingCycles",
      pluralDisplayName: "redeemingCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashCycle,
    metadata: {
      apiName: "sourceToken",
      displayName: "sourceToken",
      pluralDisplayName: "sourceToken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tokenId",
});

export const linkMaintenanceForMachine = defineLink({
  apiName: "maintenanceForMachine",
  one: {
    object: objMaintenanceLog,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashMachine,
    metadata: {
      apiName: "servicedMachine",
      displayName: "servicedMachine",
      pluralDisplayName: "servicedMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logId",
});

export const linkRevenueFromCycle = defineLink({
  apiName: "revenueFromCycle",
  one: {
    object: objRevenueRecord,
    metadata: {
      apiName: "associatedCycles",
      displayName: "associatedCycles",
      pluralDisplayName: "associatedCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWashCycle,
    metadata: {
      apiName: "originatingCycle",
      displayName: "originatingCycle",
      pluralDisplayName: "originatingCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "revenueId",
});

export const actionActivateMachineCycle = defineCreateObjectAction({
  objectType: objWashCycle,
  apiName: "activate-machine-cycle",
  displayName: "Activate Machine Cycle",
  description: "Start a new wash cycle on a machine using a redeemed coin token.",
  status: "active",
  parameterConfiguration: {
    cycleId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    selectedProgram: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteWashCycle = defineCreateObjectAction({
  objectType: objWashCycle,
  apiName: "complete-wash-cycle",
  displayName: "Complete Wash Cycle",
  description: "Mark a running cycle as completed and record the end timestamp.",
  status: "active",
  parameterConfiguration: {
    cycleId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    selectedProgram: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMachineMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceLog,
  apiName: "log-machine-maintenance",
  displayName: "Log Machine Maintenance",
  description: "Record a maintenance or repair event against a wash machine.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    performedAt: reqTs(),
    maintenanceType: reqStr(),
    notes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileRevenue = defineCreateObjectAction({
  objectType: objRevenueRecord,
  apiName: "reconcile-revenue",
  displayName: "Reconcile Revenue",
  description: "Mark a revenue record as reconciled against the facility ledger.",
  status: "active",
  parameterConfiguration: {
    revenueId: reqStr(),
    recordedAt: reqTs(),
    amountYen: reqInt(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateMachine = defineCreateObjectAction({
  objectType: objWashMachine,
  apiName: "deactivate-machine",
  displayName: "Deactivate Machine",
  description: "Flag a machine as non-operational pending repair or decommission.",
  status: "active",
  parameterConfiguration: {
    machineId: reqStr(),
    machineType: reqStr(),
    capacityKg: reqDbl(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
