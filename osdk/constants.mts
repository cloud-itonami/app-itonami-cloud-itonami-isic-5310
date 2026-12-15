export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5310" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-531-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.postalopsisic5310" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5310" as const;
export const ONTOLOGY_DISPLAY_NAME = "Universal Service Mail Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for postal sorting, routing, delivery tracking, and facility management under ISIC Rev.5 5310 universal-service mail delivery operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/postal-ops-isic-5310-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MailItem": "entityId",
  "SortingFacility": "entityId",
  "DeliveryRoute": "entityId",
  "SortingEquipment": "entityId",
  "VendorProcurement": "entityId",
  "SecurityConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-mail-item-intake": {
    "objectType": "MailItem",
    "primaryKey": "entityId"
  },
  "update-delivery-status": {
    "objectType": "MailItem",
    "primaryKey": "entityId"
  },
  "flag-security-concern": {
    "objectType": "SecurityConcernFlag",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "SortingEquipment",
    "primaryKey": "entityId"
  },
  "activate-delivery-route": {
    "objectType": "DeliveryRoute",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
