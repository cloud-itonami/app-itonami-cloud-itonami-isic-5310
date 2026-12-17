import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMailItem = defineObject({
  apiName: "MailItem",
  displayName: "Mail Item",
  pluralDisplayName: "Mail Items",
  description: "A single letter or small parcel tracked through the postal network from intake to final delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingCode: str(),
    originPostOffice: str(),
    destinationPostOffice: str(),
    itemWeightGrams: dbl(),
    intakeTimestamp: ts(),
    deliveryStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSortingFacility = defineObject({
  apiName: "SortingFacility",
  displayName: "Sorting Facility",
  pluralDisplayName: "Sorting Facilitys",
  description: "A physical postal sorting center where mail items are processed, sorted, and routed to downstream delivery routes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    facilityName: str(),
    regionCode: str(),
    dailyCapacityItems: int(),
    operationalStatus: str(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "A scheduled mail delivery route assigned to a carrier for a defined geographic segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    routeDescription: str(),
    assignedCarrierId: str(),
    estimatedDurationMinutes: int(),
    coverageArea: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSortingEquipment = defineObject({
  apiName: "SortingEquipment",
  displayName: "Sorting Equipment",
  pluralDisplayName: "Sorting Equipments",
  description: "Mechanical or automated sorting machinery installed at a postal facility for processing mail items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentId: str(),
    equipmentType: str(),
    installedDate: ts(),
    maintenanceDueDate: ts(),
    operationalEfficiency: dbl(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorProcurement = defineObject({
  apiName: "VendorProcurement",
  displayName: "Vendor Procurement",
  pluralDisplayName: "Vendor Procurements",
  description: "A procurement record for sorting equipment maintenance or facility supply contracts with registered vendors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procurementId: str(),
    vendorName: str(),
    contractValueYen: dbl(),
    contractStart: ts(),
    contractEnd: ts(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityConcernFlag = defineObject({
  apiName: "SecurityConcernFlag",
  displayName: "Security Concern Flag",
  pluralDisplayName: "Security Concern Flags",
  description: "A flag raised when a mail item or facility operation triggers a suspected security or privacy concern requiring investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagId: str(),
    severityLevel: str(),
    concernType: str(),
    raisedTimestamp: ts(),
    resolvedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMailItemProcessedAtFacility = defineLink({
  apiName: "mailItemProcessedAtFacility",
  one: {
    object: objMailItem,
    metadata: {
      apiName: "processedItems",
      displayName: "processedItems",
      pluralDisplayName: "processedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSortingFacility,
    metadata: {
      apiName: "processingFacility",
      displayName: "processingFacility",
      pluralDisplayName: "processingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryRouteAssignedToFacility = defineLink({
  apiName: "deliveryRouteAssignedToFacility",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "outboundRoutes",
      displayName: "outboundRoutes",
      pluralDisplayName: "outboundRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSortingFacility,
    metadata: {
      apiName: "originFacility",
      displayName: "originFacility",
      pluralDisplayName: "originFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSortingEquipmentInstalledAtFacility = defineLink({
  apiName: "sortingEquipmentInstalledAtFacility",
  one: {
    object: objSortingEquipment,
    metadata: {
      apiName: "installedEquipment",
      displayName: "installedEquipment",
      pluralDisplayName: "installedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSortingFacility,
    metadata: {
      apiName: "hostFacility",
      displayName: "hostFacility",
      pluralDisplayName: "hostFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorProcurementCoversEquipment = defineLink({
  apiName: "vendorProcurementCoversEquipment",
  one: {
    object: objVendorProcurement,
    metadata: {
      apiName: "coveredEquipment",
      displayName: "coveredEquipment",
      pluralDisplayName: "coveredEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSortingEquipment,
    metadata: {
      apiName: "procurementRecord",
      displayName: "procurementRecord",
      pluralDisplayName: "procurementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSecurityConcernRaisedOnMailItem = defineLink({
  apiName: "securityConcernRaisedOnMailItem",
  one: {
    object: objSecurityConcernFlag,
    metadata: {
      apiName: "flaggedItems",
      displayName: "flaggedItems",
      pluralDisplayName: "flaggedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailItem,
    metadata: {
      apiName: "concernedMailItem",
      displayName: "concernedMailItem",
      pluralDisplayName: "concernedMailItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMailItemIntake = defineCreateObjectAction({
  objectType: objMailItem,
  apiName: "register-mail-item-intake",
  displayName: "Register Mail Item Intake",
  description: "Log a new mail item at intake with tracking code, origin/destination, weight, and privacy-sealed status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingCode: reqStr(),
    originPostOffice: reqStr(),
    destinationPostOffice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDeliveryStatus = defineCreateObjectAction({
  objectType: objMailItem,
  apiName: "update-delivery-status",
  displayName: "Update Delivery Status",
  description: "Advance or update the delivery status of a mail item through the postal network.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingCode: reqStr(),
    originPostOffice: reqStr(),
    destinationPostOffice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSecurityConcern = defineCreateObjectAction({
  objectType: objSecurityConcernFlag,
  apiName: "flag-security-concern",
  displayName: "Flag Security Concern",
  description: "Raise a security or privacy concern flag on a mail item or facility operation for investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagId: reqStr(),
    severityLevel: reqStr(),
    concernType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objSortingEquipment,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Set or update the maintenance due date and operational efficiency for a sorting equipment unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentId: reqStr(),
    equipmentType: reqStr(),
    installedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDeliveryRoute = defineCreateObjectAction({
  objectType: objDeliveryRoute,
  apiName: "activate-delivery-route",
  displayName: "Activate Delivery Route",
  description: "Activate or deactivate a delivery route and assign a carrier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    routeDescription: reqStr(),
    assignedCarrierId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
