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
