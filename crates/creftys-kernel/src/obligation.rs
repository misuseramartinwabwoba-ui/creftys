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
