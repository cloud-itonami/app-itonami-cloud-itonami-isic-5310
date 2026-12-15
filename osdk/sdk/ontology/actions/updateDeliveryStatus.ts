import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateDeliveryStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    destinationPostOffice: {
      displayName: 'DestinationPostOffice';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    itemWeightGrams: {
      displayName: 'ItemWeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    originPostOffice: {
      displayName: 'OriginPostOffice';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trackingCode: {
      displayName: 'TrackingCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Advance or update the delivery status of a mail item through the postal network.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly destinationPostOffice: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly itemWeightGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly originPostOffice: ActionParam.PrimitiveType<'string'>;

    readonly trackingCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance or update the delivery status of a mail item through the postal network.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateDeliveryStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateDeliveryStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance or update the delivery status of a mail item through the postal network.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryStatus]
 * @param {ActionParam.PrimitiveType<"string">} destinationPostOffice
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [itemWeightGrams]
 * @param {ActionParam.PrimitiveType<"string">} originPostOffice
 * @param {ActionParam.PrimitiveType<"string">} trackingCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateDeliveryStatus extends ActionDefinition<updateDeliveryStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateDeliveryStatus';
    description: 'Advance or update the delivery status of a mail item through the postal network.';
    displayName: 'Update Delivery Status';
    modifiedEntities: {
      MailItem: {
        created: true;
        modified: false;
      };
    };
    parameters: updateDeliveryStatus.ParamsDefinition;
    rid: 'ri.action.update-delivery-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-delivery-status';

    signatures: updateDeliveryStatus.Signatures;
  };
  apiName: 'updateDeliveryStatus';
  type: 'action';
  unsanitizedApiName: 'update-delivery-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateDeliveryStatus: updateDeliveryStatus = {
  apiName: 'updateDeliveryStatus',
  type: 'action',
  unsanitizedApiName: 'update-delivery-status',
  osdkMetadata: $osdkMetadata,
};
