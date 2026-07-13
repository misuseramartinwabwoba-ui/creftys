use crate::identity::IdentityDigest;

#[derive(Debug, Clone, PartialEq)]
pub enum Evidence {
    EventEvidence(EventProof),
    AuthorizationEvidence(AuthProof),
    ExternalEvidence(ExternalProof),
}

#[derive(Debug, Clone, PartialEq)]
pub struct EventProof { pub commitment_hash: IdentityDigest }

#[derive(Debug, Clone, PartialEq)]
pub struct AuthProof { pub signature: Vec<u8>, pub delegation_chain_hash: IdentityDigest }

#[derive(Debug, Clone, PartialEq)]
pub struct ExternalProof { pub origin: String, pub external_hash: IdentityDigest, pub timestamp_ms: u64 }
