<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/office-causal — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-office-causal-v1`
- **Display Name**: Office Causal Graph Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `officeCausalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `officeCausalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OfficeDocument` (PK: `entityId`) — An OOXML document artifact (pptx, xlsx, or docx) that serves as the source for causal graph extraction.
- `CausalNode` (PK: `entityId`) — A typed node in the causal graph representing an element extracted from an OOXML document, carrying a stable data-id and meta annotations.
- `CausalEdge` (PK: `entityId`) — A directed edge in the causal graph connecting two CausalNodes, representing a reference, dependency, or causal relationship.
- `TensorNetwork` (PK: `entityId`) — A tensor network representation derived from the causal graph, used for visualization and structural analysis of document relationships.
- `AnalysisRun` (PK: `entityId`) — A single execution of the LangGraph.js causal-analysis agent, producing hypotheses, diagnoses, and MECE decompositions.
- `CausalHypothesis` (PK: `entityId`) — A causal hypothesis produced by the LLM agent during analysis, linking observed effects to potential causes within the document graph.
