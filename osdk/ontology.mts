import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOfficeDocument = defineObject({
  apiName: "OfficeDocument",
  displayName: "Office Document",
  pluralDisplayName: "Office Documents",
  description: "An OOXML document artifact (pptx, xlsx, or docx) that serves as the source for causal graph extraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    format: str(),
    fileSizeBytes: int(),
    uploadedAt: ts(),
    isProcessed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCausalNode = defineObject({
  apiName: "CausalNode",
  displayName: "Causal Node",
  pluralDisplayName: "Causal Nodes",
  description: "A typed node in the causal graph representing an element extracted from an OOXML document, carrying a stable data-id and meta annotations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dataId: str(),
    nodeType: str(),
    label: str(),
    embeddingVector: str(),
    confidence: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCausalEdge = defineObject({
  apiName: "CausalEdge",
  displayName: "Causal Edge",
  pluralDisplayName: "Causal Edges",
  description: "A directed edge in the causal graph connecting two CausalNodes, representing a reference, dependency, or causal relationship.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeType: str(),
    weight: dbl(),
    sourceNodeId: str(),
    targetNodeId: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTensorNetwork = defineObject({
  apiName: "TensorNetwork",
  displayName: "Tensor Network",
  pluralDisplayName: "Tensor Networks",
  description: "A tensor network representation derived from the causal graph, used for visualization and structural analysis of document relationships.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    networkName: str(),
    nodeCount: int(),
    edgeCount: int(),
    density: dbl(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnalysisRun = defineObject({
  apiName: "AnalysisRun",
  displayName: "Analysis Run",
  pluralDisplayName: "Analysis Runs",
  description: "A single execution of the LangGraph.js causal-analysis agent, producing hypotheses, diagnoses, and MECE decompositions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    modelTier: str(),
    hypothesisCount: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCausalHypothesis = defineObject({
  apiName: "CausalHypothesis",
  displayName: "Causal Hypothesis",
  pluralDisplayName: "Causal Hypothesises",
  description: "A causal hypothesis produced by the LLM agent during analysis, linking observed effects to potential causes within the document graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hypothesisText: str(),
    confidence: dbl(),
    isAdjudicated: bool(),
    adjudicationScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentContainsNode = defineLink({
  apiName: "documentContainsNode",
  one: {
    object: objOfficeDocument,
    metadata: {
      apiName: "extractedNodes",
      displayName: "extractedNodes",
      pluralDisplayName: "extractedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalNode,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeLinksNodes = defineLink({
  apiName: "edgeLinksNodes",
  one: {
    object: objCausalEdge,
    metadata: {
      apiName: "connectedNodes",
      displayName: "connectedNodes",
      pluralDisplayName: "connectedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalNode,
    metadata: {
      apiName: "sourceEdge",
      displayName: "sourceEdge",
      pluralDisplayName: "sourceEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentYieldsNetwork = defineLink({
  apiName: "documentYieldsNetwork",
  one: {
    object: objOfficeDocument,
    metadata: {
      apiName: "derivedNetworks",
      displayName: "derivedNetworks",
      pluralDisplayName: "derivedNetworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTensorNetwork,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunProducesHypothesis = defineLink({
  apiName: "runProducesHypothesis",
  one: {
    object: objAnalysisRun,
    metadata: {
      apiName: "generatedHypotheses",
      displayName: "generatedHypotheses",
      pluralDisplayName: "generatedHypotheses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalHypothesis,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "officeCausalToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "officeCausalGovernedRecords",
      displayName: "officeCausalGovernedRecords",
      pluralDisplayName: "officeCausalGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficeDocument,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "officeCausalToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "officeCausalDomainItems",
      displayName: "officeCausalDomainItems",
      pluralDisplayName: "officeCausalDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficeDocument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestOoxmlDocument = defineCreateObjectAction({
  objectType: objOfficeDocument,
  apiName: "ingest-ooxml-document",
  displayName: "Ingest OOXML Document",
  description: "Register a new OOXML document artifact (pptx/xlsx/docx) into the ontology for causal graph extraction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    format: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractCausalNodes = defineCreateObjectAction({
  objectType: objCausalNode,
  apiName: "extract-causal-nodes",
  displayName: "Extract Causal Nodes",
  description: "Parse an OfficeDocument into typed CausalNodes with stable data-id and meta annotations via the OOXML pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dataId: reqStr(),
    nodeType: reqStr(),
    label: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCausalEdge = defineCreateObjectAction({
  objectType: objCausalEdge,
  apiName: "verify-causal-edge",
  displayName: "Verify Causal Edge",
  description: "Run the LLM agent to verify or reject a proposed causal edge between two CausalNodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeType: reqStr(),
    weight: reqDbl(),
    sourceNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateTensorNetwork = defineCreateObjectAction({
  objectType: objTensorNetwork,
  apiName: "generate-tensor-network",
  displayName: "Generate Tensor Network",
  description: "Build a tensor network representation from the causal graph of a given OfficeDocument.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    networkName: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchAnalysisRun = defineCreateObjectAction({
  objectType: objAnalysisRun,
  apiName: "launch-analysis-run",
  displayName: "Launch Analysis Run",
  description: "Start a new LangGraph.js causal-analysis agent run against a document's causal graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    modelTier: reqStr(),
    hypothesisCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdjudicateHypothesis = defineCreateObjectAction({
  objectType: objCausalHypothesis,
  apiName: "adjudicate-hypothesis",
  displayName: "Adjudicate Hypothesis",
  description: "Score and adjudicate a causal hypothesis using the eval pipeline (gold set comparison, stability checks).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hypothesisText: reqStr(),
    confidence: reqDbl(),
    isAdjudicated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
