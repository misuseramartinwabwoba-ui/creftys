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
