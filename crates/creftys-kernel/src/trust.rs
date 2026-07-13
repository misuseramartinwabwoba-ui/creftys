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
