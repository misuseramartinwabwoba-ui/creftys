#!/bin/bash
# Restore all creftys-kernel source files

# Cargo.toml (already created above)

# src/invariant.rs
cat > crates/creftys-kernel/src/invariant.rs << 'EOF'
mod sealed {
    pub trait Sealed {}
}
pub trait ConstitutionalInvariant: sealed::Sealed {}
EOF

# src/identity.rs – already created above

# src/trust.rs
cat > crates/creftys-kernel/src/trust.rs << 'EOF'
use crate::invariant::sealed::Sealed;
use crate::invariant::ConstitutionalInvariant;

pub struct EvidenceVector {
    pub dimensions: Vec<f64>,
}
impl EvidenceVector {
    pub fn new(dimensions: Vec<f64>) -> Self { Self { dimensions } }
}

#[derive(Debug, Clone, PartialEq)]
pub struct Trust { confidence: f64 }
impl Sealed for Trust {}
impl ConstitutionalInvariant for Trust {}

#[derive(Debug, Clone, thiserror::Error)]
pub enum TrustError {
    #[error("weights must sum to 1.0, got {actual}")]
    InvalidWeights { actual: f64 },
    #[error("dimension mismatch: evidence {ev_len}, weights {w_len}")]
    DimensionMismatch { ev_len: usize, w_len: usize },
}

pub struct TrustWeights { pub weights: Vec<f64> }
impl TrustWeights {
    pub fn new(weights: Vec<f64>) -> Result<Self, TrustError> {
        let sum: f64 = weights.iter().sum();
        if (sum - 1.0).abs() > f64::EPSILON {
            return Err(TrustError::InvalidWeights { actual: sum });
        }
        Ok(Self { weights })
    }
}

pub struct WeightedTrustPolicy { pub weights: TrustWeights }
impl WeightedTrustPolicy {
    pub fn new(weights: TrustWeights) -> Self { Self { weights } }
}

pub trait TrustPolicy {
    fn evaluate(&self, evidence: &EvidenceVector) -> Result<Trust, TrustError>;
}

impl TrustPolicy for WeightedTrustPolicy {
    fn evaluate(&self, evidence: &EvidenceVector) -> Result<Trust, TrustError> {
        if evidence.dimensions.len() != self.weights.weights.len() {
            return Err(TrustError::DimensionMismatch {
                ev_len: evidence.dimensions.len(),
                w_len: self.weights.weights.len(),
            });
        }
        let computed: f64 = evidence.dimensions.iter().zip(self.weights.weights.iter()).map(|(e,w)| e*w).sum();
        Ok(Trust { confidence: computed.clamp(0.0, 1.0) })
    }
}

impl Trust {
    pub fn value(&self) -> f64 { self.confidence }
}
EOF

# src/event.rs
cat > crates/creftys-kernel/src/event.rs << 'EOF'
use crate::identity::{Identity, IdentityDigest};
use crate::intent::Intent;
use crate::evidence::Evidence;
use crate::time::EventTime;

pub struct Event<P> {
    pub actors: Vec<Identity>,
    pub intent: Intent,
    pub authorization: Evidence,
    pub time: EventTime,
    pub prior_state_hash: IdentityDigest,
    pub resulting_state_hash: IdentityDigest,
    pub evidence_proof: Evidence,
    pub payload: P,
}
EOF

# src/intent.rs
cat > crates/creftys-kernel/src/intent.rs << 'EOF'
use crate::identity::Identity;

#[derive(Debug, Clone, PartialEq)]
pub enum IntentStatus { Created, Authorized, Rejected, Expired, Cancelled, Executed }

#[derive(Debug, Clone)]
pub struct Intent {
    pub identity: Identity,
    pub desired_transition: String,
    pub context: String,
    pub status: IntentStatus,
}
EOF

# src/evidence.rs
cat > crates/creftys-kernel/src/evidence.rs << 'EOF'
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
EOF

# src/time.rs
cat > crates/creftys-kernel/src/time.rs << 'EOF'
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord)]
pub struct EventTime(pub u64);
EOF

# src/delegation.rs
cat > crates/creftys-kernel/src/delegation.rs << 'EOF'
#[derive(Debug, Clone)]
pub struct Scope { pub permissions: Vec<String>, pub max_depth: u32 }
impl Scope {
    pub fn is_subset_of(&self, other: &Scope) -> bool {
        self.max_depth <= other.max_depth && self.permissions.iter().all(|p| other.permissions.contains(p))
    }
}
EOF

# src/obligation.rs
cat > crates/creftys-kernel/src/obligation.rs << 'EOF'
use crate::identity::Identity;
use crate::time::EventTime;
use crate::value::Value;

#[derive(Debug, Clone, PartialEq)]
pub enum ObligationStatus { Active, Settled, Forgiven, Transferred, Expired }

pub struct Obligation {
    pub obligor: Identity,
    pub obligee: Identity,
    pub value: Value,
    pub temporal_bound: EventTime,
    pub status: ObligationStatus,
}

impl Obligation {
    pub fn evaluate_lazy_expiration(&mut self, query_time: &EventTime) {
        if self.status == ObligationStatus::Active && query_time > &self.temporal_bound {
            self.status = ObligationStatus::Expired;
        }
    }
}
EOF

# src/risk.rs
cat > crates/creftys-kernel/src/risk.rs << 'EOF'
use crate::trust::Trust;

pub struct RiskBoundary {
    pub max_allowable_risk: f64,
    pub absolute_capacity_cap: f64,
}
impl RiskBoundary {
    pub fn available_capacity(&self, current_exposure: f64, trust: Trust) -> f64 {
        let vulnerability = 1.0 - trust.value();
        if vulnerability <= f64::EPSILON {
            return self.absolute_capacity_cap;
        }
        let risk = current_exposure * vulnerability;
        if risk >= self.max_allowable_risk { return 0.0; }
        let headroom = self.max_allowable_risk - risk;
        (headroom / vulnerability).min(self.absolute_capacity_cap)
    }
}
EOF

# src/value.rs
cat > crates/creftys-kernel/src/value.rs << 'EOF'
#[derive(Debug, Clone, PartialEq)]
pub struct Value { magnitude: f64, context: String }
impl Value {
    pub fn new(magnitude: f64, context: &str) -> Self { Self { magnitude, context: context.to_string() } }
    pub fn magnitude(&self) -> f64 { self.magnitude }
    pub fn context(&self) -> &str { &self.context }
}
EOF

# src/relationship.rs
cat > crates/creftys-kernel/src/relationship.rs << 'EOF'
use crate::identity::Identity;

#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct RelationshipType(pub &'static str);
impl RelationshipType {
    pub const SAME_SUBJECT: Self = Self("SameSubject");
    pub const DELEGATES: Self = Self("Delegates");
    pub const CONTROLS: Self = Self("Controls");
    pub const OCCUPIES: Self = Self("Occupies");
    pub const OWNS_CLAIM: Self = Self("OwnsClaim");
    pub const WITNESSED_BY: Self = Self("WitnessedBy");
}

#[derive(Debug, Clone)]
pub struct Relationship {
    pub relation_type: RelationshipType,
    pub parties: Vec<Identity>,
    pub context: String,
}
EOF

# src/state.rs
cat > crates/creftys-kernel/src/state.rs << 'EOF'
use crate::event::Event;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DerivationError { MissingPriorState, HashMismatch, InvalidEventOrdering }

pub trait StateDeriver {
    type EventPayload;
    type State;
    fn derive<I: IntoIterator<Item = Event<Self::EventPayload>>>(events: I) -> Result<Self::State, DerivationError>;
}
EOF

echo "Kernel sources restored."
