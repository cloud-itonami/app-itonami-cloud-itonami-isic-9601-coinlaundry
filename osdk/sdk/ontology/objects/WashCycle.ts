import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WashMachine } from './WashMachine.js';
import type { CoinToken } from './CoinToken.js';
import type { RevenueRecord } from './RevenueRecord.js';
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

export namespace WashCycle {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'cycleId'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'revenueId'
    | 'selectedProgram'
    | 'startedAt'
    | 'status'
    | 'tokenId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly executedCycles: WashMachine.ObjectSet;
    readonly originatingCycle: $SingleLinkAccessor<RevenueRecord>;
    readonly sourceToken: $SingleLinkAccessor<CoinToken>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
    readonly cycleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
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
     *   display name: 'RevenueId'
     */
    readonly revenueId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SelectedProgram'
     */
    readonly selectedProgram: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenId'
     */
    readonly tokenId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WashCycle, WashCycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WashCycle.Props = keyof WashCycle.Props,
  > = $Osdk.Instance<WashCycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WashCycle.Props = keyof WashCycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WashCycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WashCycle';
  primaryKeyApiName: 'cycleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WashCycle.ObjectSet;
    props: WashCycle.Props;
    linksType: WashCycle.Links;
    strictProps: WashCycle.StrictProps;
    requiredProps: 'cycleId';
    apiName: 'WashCycle';
    description: 'A single wash or dry cycle executed on a machine, tracked from start to completion.';
    displayName: 'Wash Cycle';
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
      executedCycles: $ObjectMetadata.Link<WashMachine, true>;
      originatingCycle: $ObjectMetadata.Link<RevenueRecord, false>;
      sourceToken: $ObjectMetadata.Link<CoinToken, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cycleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      cycleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'RevenueId'
       */
      revenueId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SelectedProgram'
       */
      selectedProgram: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenId'
       */
      tokenId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.WashCycle';
    status: 'ACTIVE';
    titleProperty: 'cycleId';
    type: 'object';
    visibility: undefined;
  };
}

export const WashCycle = {
  type: 'object',
  apiName: 'WashCycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cycleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WashCycle',
  },
} satisfies WashCycle & { internalDoNotUseMetadata: { rid: string } } as WashCycle;
