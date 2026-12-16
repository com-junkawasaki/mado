<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/mado — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-mado-v1`
- **Display Name**: Soft KVM Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `softKvmSharingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `softKvmSharingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KvmSession` (PK: `sessionId`) — An active KVM sharing session between a host and one or more remote endpoints.
- `NodeEndpoint` (PK: `nodeId`) — A physical or logical machine participating in the KVM network, discovered via mDNS.
- `VideoStream` (PK: `streamId`) — A low-latency video capture and encoding pipeline attached to a node endpoint.
- `InputDevice` (PK: `deviceId`) — A keyboard or mouse input device managed by the input plugin for remote injection.
- `SecurityHandshake` (PK: `handshakeId`) — A TLS 1.3 handshake record between two nodes in the KVM network.
- `ServiceUnit` (PK: `unitId`) — An OS-level service unit (systemd, launchd, or Windows service) managing the KVM daemon.
