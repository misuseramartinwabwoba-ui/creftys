#[derive(Debug, Clone, PartialEq)]
pub struct Value { magnitude: f64, context: String }
impl Value {
    pub fn new(magnitude: f64, context: &str) -> Self { Self { magnitude, context: context.to_string() } }
    pub fn magnitude(&self) -> f64 { self.magnitude }
    pub fn context(&self) -> &str { &self.context }
}
