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

export const objKvmSession = defineObject({
  apiName: "KvmSession",
  displayName: "KVM Session",
  pluralDisplayName: "KVM Sessions",
  description: "An active KVM sharing session between a host and one or more remote endpoints.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    hostNodeId: str(),
    videoLatencyP99Ms: dbl(),
    inputLatencyP99Ms: dbl(),
    isActive: bool(),
    startedAt: ts(),
    nodeId: str(),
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

export const objNodeEndpoint = defineObject({
  apiName: "NodeEndpoint",
  displayName: "Node Endpoint",
  pluralDisplayName: "Node Endpoints",
  description: "A physical or logical machine participating in the KVM network, discovered via mDNS.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    hostname: str(),
    osPlatform: str(),
    cpuUsageP99Percent: dbl(),
    memoryUsageP99Mb: dbl(),
    lastSeenAt: ts(),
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

export const objVideoStream = defineObject({
  apiName: "VideoStream",
  displayName: "Video Stream",
  pluralDisplayName: "Video Streams",
  description: "A low-latency video capture and encoding pipeline attached to a node endpoint.",
  primaryKeyPropertyApiName: "streamId",
  titlePropertyApiName: "streamId",
  implementsInterfaces: interfaceMapping,
  properties: {
    streamId: str(),
    codec: str(),
    frameRateFps: int(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    isEncrypted: bool(),
    nodeId: str(),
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

export const objInputDevice = defineObject({
  apiName: "InputDevice",
  displayName: "Input Device",
  pluralDisplayName: "Input Devices",
  description: "A keyboard or mouse input device managed by the input plugin for remote injection.",
  primaryKeyPropertyApiName: "deviceId",
  titlePropertyApiName: "deviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deviceId: str(),
    deviceType: str(),
    injectionLatencyP99Ms: dbl(),
    isConnected: bool(),
    lastEventAt: ts(),
    nodeId: str(),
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

export const objSecurityHandshake = defineObject({
  apiName: "SecurityHandshake",
  displayName: "Security Handshake",
  pluralDisplayName: "Security Handshakes",
  description: "A TLS 1.3 handshake record between two nodes in the KVM network.",
  primaryKeyPropertyApiName: "handshakeId",
  titlePropertyApiName: "handshakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handshakeId: str(),
    initiatorNodeId: str(),
    responderNodeId: str(),
    tlsVersion: str(),
    establishedAt: ts(),
    isVerified: bool(),
    nodeId: str(),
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

export const objServiceUnit = defineObject({
  apiName: "ServiceUnit",
  displayName: "Service Unit",
  pluralDisplayName: "Service Units",
  description: "An OS-level service unit (systemd, launchd, or Windows service) managing the KVM daemon.",
  primaryKeyPropertyApiName: "unitId",
  titlePropertyApiName: "unitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    unitId: str(),
    serviceManager: str(),
    unitName: str(),
    isRunning: bool(),
    startedAt: ts(),
    nodeId: str(),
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

export const linkHostedSession = defineLink({
  apiName: "hostedSession",
  one: {
    object: objNodeEndpoint,
    metadata: {
      apiName: "hostedSessions",
      displayName: "hostedSessions",
      pluralDisplayName: "hostedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKvmSession,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkAttachedStream = defineLink({
  apiName: "attachedStream",
  one: {
    object: objNodeEndpoint,
    metadata: {
      apiName: "attachedStreams",
      displayName: "attachedStreams",
      pluralDisplayName: "attachedStreams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVideoStream,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkConnectedDevice = defineLink({
  apiName: "connectedDevice",
  one: {
    object: objNodeEndpoint,
    metadata: {
      apiName: "connectedDevices",
      displayName: "connectedDevices",
      pluralDisplayName: "connectedDevices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInputDevice,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkNegotiatedHandshake = defineLink({
  apiName: "negotiatedHandshake",
  one: {
    object: objNodeEndpoint,
    metadata: {
      apiName: "negotiatedHandshakes",
      displayName: "negotiatedHandshakes",
      pluralDisplayName: "negotiatedHandshakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityHandshake,
    metadata: {
      apiName: "initiatorNode",
      displayName: "initiatorNode",
      pluralDisplayName: "initiatorNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkManagedService = defineLink({
  apiName: "managedService",
  one: {
    object: objNodeEndpoint,
    metadata: {
      apiName: "managedServices",
      displayName: "managedServices",
      pluralDisplayName: "managedServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceUnit,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "softKvmSharingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "softKvmSharingGovernedRecords",
      displayName: "softKvmSharingGovernedRecords",
      pluralDisplayName: "softKvmSharingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKvmSession,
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
  apiName: "softKvmSharingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "softKvmSharingDomainItems",
      displayName: "softKvmSharingDomainItems",
      pluralDisplayName: "softKvmSharingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKvmSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStartKvmSession = defineCreateObjectAction({
  objectType: objKvmSession,
  apiName: "start-kvm-session",
  displayName: "Start KVM Session",
  description: "Initiates a new KVM sharing session between the host node and a remote endpoint.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    hostNodeId: reqStr(),
    videoLatencyP99Ms: reqDbl(),
    inputLatencyP99Ms: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterNodeEndpoint = defineCreateObjectAction({
  objectType: objNodeEndpoint,
  apiName: "register-node-endpoint",
  displayName: "Register Node Endpoint",
  description: "Registers a new machine into the KVM network via mDNS discovery.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    hostname: reqStr(),
    osPlatform: reqStr(),
    cpuUsageP99Percent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateTlsHandshake = defineCreateObjectAction({
  objectType: objSecurityHandshake,
  apiName: "initiate-tls-handshake",
  displayName: "Initiate TLS Handshake",
  description: "Begins a TLS 1.3 handshake between two nodes for encrypted communication.",
  status: "active",
  parameterConfiguration: {
    handshakeId: reqStr(),
    initiatorNodeId: reqStr(),
    responderNodeId: reqStr(),
    tlsVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployServiceUnit = defineCreateObjectAction({
  objectType: objServiceUnit,
  apiName: "deploy-service-unit",
  displayName: "Deploy Service Unit",
  description: "Installs and starts the KVM daemon as a system service on the target platform.",
  status: "active",
  parameterConfiguration: {
    unitId: reqStr(),
    serviceManager: reqStr(),
    unitName: reqStr(),
    isRunning: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachVideoStream = defineCreateObjectAction({
  objectType: objVideoStream,
  apiName: "attach-video-stream",
  displayName: "Attach Video Stream",
  description: "Creates and attaches a low-latency video capture pipeline to a node endpoint.",
  status: "active",
  parameterConfiguration: {
    streamId: reqStr(),
    codec: reqStr(),
    frameRateFps: reqInt(),
    resolutionWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
