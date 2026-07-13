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
