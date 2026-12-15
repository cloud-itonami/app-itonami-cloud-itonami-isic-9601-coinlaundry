import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WashCycle } from './WashCycle.js';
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

export namespace CoinToken {
  export type PropertyKeys =
    | 'createdAt'
    | 'denominationYen'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRedeemed'
    | 'issuedAt'
    | 'tokenId'
    | 'tokenType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly redeemingCycles: WashCycle.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DenominationYen'
     */
    readonly denominationYen: $PropType['integer'] | undefined;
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
     *   display name: 'IsRedeemed'
     */
    readonly isRedeemed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenId'
     */
    readonly tokenId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TokenType'
     */
    readonly tokenType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CoinToken, CoinToken.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoinToken.Props = keyof CoinToken.Props,
  > = $Osdk.Instance<CoinToken, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoinToken.Props = keyof CoinToken.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoinToken extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoinToken';
  primaryKeyApiName: 'tokenId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoinToken.ObjectSet;
    props: CoinToken.Props;
    linksType: CoinToken.Links;
    strictProps: CoinToken.StrictProps;
    requiredProps: 'tokenId';
    apiName: 'CoinToken';
    description: 'A physical or digital token inserted by a user to activate a wash machine.';
    displayName: 'Coin Token';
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
      redeemingCycles: $ObjectMetadata.Link<WashCycle, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tokenId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DenominationYen'
       */
      denominationYen: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsRedeemed'
       */
      isRedeemed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenId'
       */
      tokenId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenType'
       */
      tokenType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CoinToken';
    status: 'ACTIVE';
    titleProperty: 'tokenId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoinToken = {
  type: 'object',
  apiName: 'CoinToken',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tokenId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoinToken',
  },
} satisfies CoinToken & { internalDoNotUseMetadata: { rid: string } } as CoinToken;
