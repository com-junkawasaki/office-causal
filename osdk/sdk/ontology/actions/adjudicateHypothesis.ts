import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adjudicateHypothesis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjudicationScore: {
      displayName: 'AdjudicationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidence: {
      displayName: 'Confidence';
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
    hypothesisText: {
      displayName: 'HypothesisText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAdjudicated: {
      displayName: 'IsAdjudicated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Score and adjudicate a causal hypothesis using the eval pipeline (gold set comparison, stability checks).
   */
  export interface Params {
    readonly adjudicationScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hypothesisText: ActionParam.PrimitiveType<'string'>;

    readonly isAdjudicated: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Score and adjudicate a causal hypothesis using the eval pipeline (gold set comparison, stability checks).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adjudicateHypothesis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adjudicateHypothesis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Score and adjudicate a causal hypothesis using the eval pipeline (gold set comparison, stability checks).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [adjudicationScore]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hypothesisText
 * @param {ActionParam.PrimitiveType<"boolean">} isAdjudicated
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adjudicateHypothesis extends ActionDefinition<adjudicateHypothesis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adjudicateHypothesis';
    description: 'Score and adjudicate a causal hypothesis using the eval pipeline (gold set comparison, stability checks).';
    displayName: 'Adjudicate Hypothesis';
    modifiedEntities: {
      CausalHypothesis: {
        created: true;
        modified: false;
      };
    };
    parameters: adjudicateHypothesis.ParamsDefinition;
    rid: 'ri.action.adjudicate-hypothesis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adjudicate-hypothesis';

    signatures: adjudicateHypothesis.Signatures;
  };
  apiName: 'adjudicateHypothesis';
  type: 'action';
  unsanitizedApiName: 'adjudicate-hypothesis';
  osdkMetadata: typeof $osdkMetadata;
}

export const adjudicateHypothesis: adjudicateHypothesis = {
  apiName: 'adjudicateHypothesis',
  type: 'action',
  unsanitizedApiName: 'adjudicate-hypothesis',
  osdkMetadata: $osdkMetadata,
};
