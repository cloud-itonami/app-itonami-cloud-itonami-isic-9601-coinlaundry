import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logMachineMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    costYen: {
      displayName: 'CostYen';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceType: {
      displayName: 'MaintenanceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    performedAt: {
      displayName: 'PerformedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Record a maintenance or repair event against a wash machine.
   */
  export interface Params {
    readonly costYen?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceType: ActionParam.PrimitiveType<'string'>;

    readonly notes: ActionParam.PrimitiveType<'string'>;

    readonly performedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a maintenance or repair event against a wash machine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logMachineMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logMachineMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a maintenance or repair event against a wash machine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [costYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"string">} maintenanceType
 * @param {ActionParam.PrimitiveType<"string">} notes
 * @param {ActionParam.PrimitiveType<"timestamp">} performedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logMachineMaintenance extends ActionDefinition<logMachineMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logMachineMaintenance';
    description: 'Record a maintenance or repair event against a wash machine.';
    displayName: 'Log Machine Maintenance';
    modifiedEntities: {
      MaintenanceLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logMachineMaintenance.ParamsDefinition;
    rid: 'ri.action.log-machine-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-machine-maintenance';

    signatures: logMachineMaintenance.Signatures;
  };
  apiName: 'logMachineMaintenance';
  type: 'action';
  unsanitizedApiName: 'log-machine-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const logMachineMaintenance: logMachineMaintenance = {
  apiName: 'logMachineMaintenance',
  type: 'action',
  unsanitizedApiName: 'log-machine-maintenance',
  osdkMetadata: $osdkMetadata,
};
