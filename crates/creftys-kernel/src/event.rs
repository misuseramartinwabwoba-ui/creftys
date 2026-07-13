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
