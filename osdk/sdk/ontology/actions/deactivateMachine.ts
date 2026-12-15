import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateMachine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityKg: {
      displayName: 'CapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleId: {
      displayName: 'CycleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    installLocation: {
      displayName: 'InstallLocation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    machineId: {
      displayName: 'MachineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    machineType: {
      displayName: 'MachineType';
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
   * Flag a machine as non-operational pending repair or decommission.
   */
  export interface Params {
    readonly capacityKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installLocation?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastMaintenanceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly logId?: ActionParam.PrimitiveType<'string'> | null;

    readonly machineId: ActionParam.PrimitiveType<'string'>;

    readonly machineType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a machine as non-operational pending repair or decommission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateMachine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateMachine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a machine as non-operational pending repair or decommission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} capacityKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cycleId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [installLocation]
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceAt]
 * @param {ActionParam.PrimitiveType<"string">} [logId]
 * @param {ActionParam.PrimitiveType<"string">} machineId
 * @param {ActionParam.PrimitiveType<"string">} machineType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateMachine extends ActionDefinition<deactivateMachine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateMachine';
    description: 'Flag a machine as non-operational pending repair or decommission.';
    displayName: 'Deactivate Machine';
    modifiedEntities: {
      WashMachine: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateMachine.ParamsDefinition;
    rid: 'ri.action.deactivate-machine';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-machine';

    signatures: deactivateMachine.Signatures;
  };
  apiName: 'deactivateMachine';
  type: 'action';
  unsanitizedApiName: 'deactivate-machine';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateMachine: deactivateMachine = {
  apiName: 'deactivateMachine',
  type: 'action',
  unsanitizedApiName: 'deactivate-machine',
  osdkMetadata: $osdkMetadata,
};
