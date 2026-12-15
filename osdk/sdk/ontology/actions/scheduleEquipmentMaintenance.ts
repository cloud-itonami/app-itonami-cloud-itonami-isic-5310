import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleEquipmentMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    installedDate: {
      displayName: 'InstalledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceDueDate: {
      displayName: 'MaintenanceDueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalEfficiency: {
      displayName: 'OperationalEfficiency';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Set or update the maintenance due date and operational efficiency for a sorting equipment unit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceDueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalEfficiency?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set or update the maintenance due date and operational efficiency for a sorting equipment unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleEquipmentMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleEquipmentMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set or update the maintenance due date and operational efficiency for a sorting equipment unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} installedDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [maintenanceDueDate]
 * @param {ActionParam.PrimitiveType<"double">} [operationalEfficiency]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleEquipmentMaintenance extends ActionDefinition<scheduleEquipmentMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleEquipmentMaintenance';
    description: 'Set or update the maintenance due date and operational efficiency for a sorting equipment unit.';
    displayName: 'Schedule Equipment Maintenance';
    modifiedEntities: {
      SortingEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleEquipmentMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-equipment-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-equipment-maintenance';

    signatures: scheduleEquipmentMaintenance.Signatures;
  };
  apiName: 'scheduleEquipmentMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-equipment-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleEquipmentMaintenance: scheduleEquipmentMaintenance = {
  apiName: 'scheduleEquipmentMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-equipment-maintenance',
  osdkMetadata: $osdkMetadata,
};
