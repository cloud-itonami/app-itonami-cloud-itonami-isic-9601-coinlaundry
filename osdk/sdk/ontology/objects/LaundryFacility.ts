import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WashMachine } from './WashMachine.js';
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

export namespace LaundryFacility {
  export type PropertyKeys =
    | 'address'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'facilityName'
    | 'governanceStatus'
    | 'isAcceptingNewTokens'
    | 'machineId'
    | 'openedAt'
    | 'totalMachines'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostingFacility: $SingleLinkAccessor<WashMachine>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Address'
     */
    readonly address: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAcceptingNewTokens'
     */
    readonly isAcceptingNewTokens: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenedAt'
     */
    readonly openedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalMachines'
     */
    readonly totalMachines: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LaundryFacility, LaundryFacility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaundryFacility.Props = keyof LaundryFacility.Props,
  > = $Osdk.Instance<LaundryFacility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaundryFacility.Props = keyof LaundryFacility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LaundryFacility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LaundryFacility';
  primaryKeyApiName: 'facilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LaundryFacility.ObjectSet;
    props: LaundryFacility.Props;
    linksType: LaundryFacility.Links;
    strictProps: LaundryFacility.StrictProps;
    requiredProps: 'facilityId';
    apiName: 'LaundryFacility';
    description: 'The physical coin-operated laundry location containing multiple machines.';
    displayName: 'Laundry Facility';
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
      hostingFacility: $ObjectMetadata.Link<WashMachine, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'facilityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Address'
       */
      address: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAcceptingNewTokens'
       */
      isAcceptingNewTokens: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenedAt'
       */
      openedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalMachines'
       */
      totalMachines: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.LaundryFacility';
    status: 'ACTIVE';
    titleProperty: 'facilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LaundryFacility = {
  type: 'object',
  apiName: 'LaundryFacility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'facilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LaundryFacility',
  },
} satisfies LaundryFacility & { internalDoNotUseMetadata: { rid: string } } as LaundryFacility;
