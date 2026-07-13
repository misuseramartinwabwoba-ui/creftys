#[derive(Debug, Clone)]
pub struct Scope { pub permissions: Vec<String>, pub max_depth: u32 }
impl Scope {
    pub fn is_subset_of(&self, other: &Scope) -> bool {
        self.max_depth <= other.max_depth && self.permissions.iter().all(|p| other.permissions.contains(p))
    }
}
