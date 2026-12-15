import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LaundryFacility } from './LaundryFacility.js';
import type { WashCycle } from './WashCycle.js';
import type { MaintenanceLog } from './MaintenanceLog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WashMachine {
  export type PropertyKeys =
    | 'capacityKg'
    | 'createdAt'
    | 'cycleId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'installLocation'
    | 'isOperational'
    | 'lastMaintenanceAt'
    | 'logId'
    | 'machineId'
    | 'machineType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly installedMachines: LaundryFacility.ObjectSet;
    readonly operatingMachine: $SingleLinkAccessor<WashCycle>;
    readonly servicedMachine: $SingleLinkAccessor<MaintenanceLog>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityKg'
     */
    readonly capacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleId'
     */
    readonly cycleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstallLocation'
     */
    readonly installLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceAt'
     */
    readonly lastMaintenanceAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogId'
     */
    readonly logId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MachineType'
     */
    readonly machineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WashMachine, WashMachine.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WashMachine.Props = keyof WashMachine.Props,
  > = $Osdk.Instance<WashMachine, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WashMachine.Props = keyof WashMachine.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WashMachine extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WashMachine';
  primaryKeyApiName: 'machineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WashMachine.ObjectSet;
    props: WashMachine.Props;
    linksType: WashMachine.Links;
    strictProps: WashMachine.StrictProps;
    requiredProps: 'machineId';
    apiName: 'WashMachine';
    description: 'A physical coin-operated washing or drying machine installed at the facility.';
    displayName: 'Wash Machine';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      installedMachines: $ObjectMetadata.Link<LaundryFacility, true>;
      operatingMachine: $ObjectMetadata.Link<WashCycle, false>;
      servicedMachine: $ObjectMetadata.Link<MaintenanceLog, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'machineId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityKg'
       */
      capacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleId'
       */
      cycleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstallLocation'
       */
      installLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceAt'
       */
      lastMaintenanceAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogId'
       */
      logId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineType'
       */
      machineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WashMachine';
    status: 'ACTIVE';
    titleProperty: 'machineId';
    type: 'object';
    visibility: undefined;
  };
}

export const WashMachine = {
  type: 'object',
  apiName: 'WashMachine',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'machineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WashMachine',
  },
} satisfies WashMachine & { internalDoNotUseMetadata: { rid: string } } as WashMachine;
