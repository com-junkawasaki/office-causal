export const REPO_FULL_NAME = "com-junkawasaki/office-causal" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-office-causal-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.officecausal" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiOfficeCausal" as const;
export const ONTOLOGY_DISPLAY_NAME = "Office Causal Graph Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for typed causal graphs extracted from MS Office OOXML documents (pptx/xlsx/docx), covering document artifacts, graph nodes, causal edges, tensor networks, and LLM analysis runs." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "officeCausalToRepositoryAnchor",
    "fromObject": "OfficeDocument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "officeCausalToCanonicalParent",
    "fromObject": "OfficeDocument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/office-causal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OfficeDocument": "entityId",
  "CausalNode": "entityId",
  "CausalEdge": "entityId",
  "TensorNetwork": "entityId",
  "AnalysisRun": "entityId",
  "CausalHypothesis": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-ooxml-document": {
    "objectType": "OfficeDocument",
    "primaryKey": "entityId"
  },
  "extract-causal-nodes": {
    "objectType": "CausalNode",
    "primaryKey": "entityId"
  },
  "verify-causal-edge": {
    "objectType": "CausalEdge",
    "primaryKey": "entityId"
  },
  "generate-tensor-network": {
    "objectType": "TensorNetwork",
    "primaryKey": "entityId"
  },
  "launch-analysis-run": {
    "objectType": "AnalysisRun",
    "primaryKey": "entityId"
  },
  "adjudicate-hypothesis": {
    "objectType": "CausalHypothesis",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
