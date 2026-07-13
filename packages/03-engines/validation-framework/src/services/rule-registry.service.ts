import type { ValidationRule, RuleCategory } from '@creftys/validation-framework';

export class RuleRegistry {
  private rules: ValidationRule[] = [];

  register(rule: ValidationRule): void { this.rules.push(rule); }
  registerMany(rules: ValidationRule[]): void { this.rules.push(...rules); }
  getAll(): ValidationRule[] { return [...this.rules]; }
  getByCategory(category: RuleCategory): ValidationRule[] { return this.rules.filter(r => r.category === category); }
  getEnabled(): ValidationRule[] { return this.rules.filter(r => r.metadata.enabled); }
  getByCategories(categories: RuleCategory[]): ValidationRule[] { return this.rules.filter(r => categories.includes(r.category)); }
}
