use crate::invariant::sealed::Sealed;
use crate::invariant::ConstitutionalInvariant;

#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct IdentityDigest([u8; 32]);

impl IdentityDigest {
    pub(crate) fn from_bytes(bytes: [u8; 32]) -> Self {
        Self(bytes)
    }
}

pub fn hash_identity_input(data: &[u8]) -> IdentityDigest {
    let mut hash = [0u8; 32];
    for (i, byte) in data.iter().enumerate() {
        hash[i % 32] ^= byte;
    }
    IdentityDigest(hash)
}

#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct Identity(IdentityDigest);

impl Sealed for Identity {}
impl ConstitutionalInvariant for Identity {}

impl Identity {
    pub fn new(digest: IdentityDigest) -> Self {
        Self(digest)
    }
    pub fn digest(&self) -> &IdentityDigest {
        &self.0
    }
}
