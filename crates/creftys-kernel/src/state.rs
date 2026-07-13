use crate::event::Event;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DerivationError { MissingPriorState, HashMismatch, InvalidEventOrdering }

pub trait StateDeriver {
    type EventPayload;
    type State;
    fn derive<I: IntoIterator<Item = Event<Self::EventPayload>>>(events: I) -> Result<Self::State, DerivationError>;
}
