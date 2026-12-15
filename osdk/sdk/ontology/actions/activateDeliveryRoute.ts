import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateDeliveryRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedCarrierId: {
      displayName: 'AssignedCarrierId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageArea: {
      displayName: 'CoverageArea';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    routeCode: {
      displayName: 'RouteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeDescription: {
      displayName: 'RouteDescription';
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
   * Activate or deactivate a delivery route and assign a carrier.
   */
  export interface Params {
    readonly assignedCarrierId: ActionParam.PrimitiveType<'string'>;

    readonly coverageArea?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly routeCode: ActionParam.PrimitiveType<'string'>;

    readonly routeDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate or deactivate a delivery route and assign a carrier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateDeliveryRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateDeliveryRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate or deactivate a delivery route and assign a carrier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedCarrierId
 * @param {ActionParam.PrimitiveType<"string">} [coverageArea]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationMinutes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} routeCode
 * @param {ActionParam.PrimitiveType<"string">} routeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateDeliveryRoute extends ActionDefinition<activateDeliveryRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateDeliveryRoute';
    description: 'Activate or deactivate a delivery route and assign a carrier.';
    displayName: 'Activate Delivery Route';
    modifiedEntities: {
      DeliveryRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateDeliveryRoute.ParamsDefinition;
    rid: 'ri.action.activate-delivery-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-delivery-route';

    signatures: activateDeliveryRoute.Signatures;
  };
  apiName: 'activateDeliveryRoute';
  type: 'action';
  unsanitizedApiName: 'activate-delivery-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateDeliveryRoute: activateDeliveryRoute = {
  apiName: 'activateDeliveryRoute',
  type: 'action',
  unsanitizedApiName: 'activate-delivery-route',
  osdkMetadata: $osdkMetadata,
};
