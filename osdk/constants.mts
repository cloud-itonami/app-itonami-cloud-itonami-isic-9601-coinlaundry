export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9601-coinlaundry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.coinlaundry9601" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9601Coinla" as const;
export const ONTOLOGY_DISPLAY_NAME = "Coin-Operated Self-Service Laundry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 9601 coin-operated (self-service) laundry operations, modelling machine state, coin/token lifecycle, wash cycles, and governance of unattended textile cleaning." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/coin-laundry-9601-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WashMachine": "machineId",
  "CoinToken": "tokenId",
  "WashCycle": "cycleId",
  "LaundryFacility": "facilityId",
  "MaintenanceLog": "logId",
  "RevenueRecord": "revenueId"
} as const;
export const ACTION_BINDINGS = {
  "activate-machine-cycle": {
    "objectType": "WashCycle",
    "primaryKey": "cycleId"
  },
  "complete-wash-cycle": {
    "objectType": "WashCycle",
    "primaryKey": "cycleId"
  },
  "log-machine-maintenance": {
    "objectType": "MaintenanceLog",
    "primaryKey": "logId"
  },
  "reconcile-revenue": {
    "objectType": "RevenueRecord",
    "primaryKey": "revenueId"
  },
  "deactivate-machine": {
    "objectType": "WashMachine",
    "primaryKey": "machineId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
