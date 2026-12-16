export const REPO_FULL_NAME = "com-junkawasaki/mado" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-mado-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.softkvmsharing" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiMado" as const;
export const ONTOLOGY_DISPLAY_NAME = "Soft KVM Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a LAN-only, low-latency KVM sharing system with mDNS discovery, TLS 1.3 security, and per-OS platform backends." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "softKvmSharingToRepositoryAnchor",
    "fromObject": "KvmSession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "softKvmSharingToCanonicalParent",
    "fromObject": "KvmSession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/soft-kvm-sharing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KvmSession": "sessionId",
  "NodeEndpoint": "nodeId",
  "VideoStream": "streamId",
  "InputDevice": "deviceId",
  "SecurityHandshake": "handshakeId",
  "ServiceUnit": "unitId"
} as const;
export const ACTION_BINDINGS = {
  "start-kvm-session": {
    "objectType": "KvmSession",
    "primaryKey": "sessionId"
  },
  "register-node-endpoint": {
    "objectType": "NodeEndpoint",
    "primaryKey": "nodeId"
  },
  "initiate-tls-handshake": {
    "objectType": "SecurityHandshake",
    "primaryKey": "handshakeId"
  },
  "deploy-service-unit": {
    "objectType": "ServiceUnit",
    "primaryKey": "unitId"
  },
  "attach-video-stream": {
    "objectType": "VideoStream",
    "primaryKey": "streamId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
