import type { PropertyValidationData } from '@creftys/validation-framework';
import type {
  ValidationResult, ValidationIssue, PipelineReport,
  RuleCategory, ValidationRule
} from '@creftys/validation-framework';
import {
  RiskLevel, ValidationStatus
} from '@creftys/validation-framework';
import { MailoRule, TenureRule, SpousalConsentRule } from '@creftys/legal-core';
import { GeometryRule, ReserveOverlapRule } from '@creftys/spatial-intelligence';
import { CitizenRule, CompanyRule } from '@creftys/identity-core';
import { DuplicateTitleRule, DocumentIntegrityRule } from '@creftys/fraud-engine';
import { RuleRegistry } from './rule-registry.service';
import { VerificationEngine } from '@creftys/verification-engine';

export class ValidationOrchestrator {
  private registry: RuleRegistry;
  private verification: VerificationEngine;

  constructor() {
    this.registry = new RuleRegistry();
    this.registry.registerMany([
      new MailoRule(),
      new TenureRule(),
      new SpousalConsentRule(),
      new GeometryRule(),
      new ReserveOverlapRule(),
      new CitizenRule(),
      new CompanyRule(),
      new DuplicateTitleRule(),
      new DocumentIntegrityRule(),
    ]);
    this.verification = new VerificationEngine();
  }

  async validate(data: PropertyValidationData): Promise<ValidationResult> {
    const allIssues = await this.executeRulesParallel(this.registry.getEnabled(), data);
    return this.verification.evaluate(allIssues);
  }

  async validateCategories(
    data: PropertyValidationData,
    categories: RuleCategory[]
  ): Promise<PipelineReport> {
    const rules = this.registry.getByCategories(categories).filter(r => r.metadata.enabled);
    const allIssues = await this.executeRulesParallel(rules, data);

    const issuesByCategory: Partial<Record<RuleCategory, ValidationIssue[]>> = {};
    for (const issue of allIssues) {
      const cat = issue.category;
      if (!issuesByCategory[cat]) issuesByCategory[cat] = [];
      issuesByCategory[cat]!.push(issue);
    }

    const result = this.verification.evaluate(allIssues);
    return {
      categoriesRun: categories,
      totalRules: rules.length,
      issuesByCategory,
      summary: result,
    };
  }

  private async executeRulesParallel(
    rules: ValidationRule[],
    data: PropertyValidationData
  ): Promise<ValidationIssue[]> {
    const resultArrays = await Promise.all(
      rules.map(async (rule) => {
        try {
          const context = rule.buildContext(data);
          return await rule.execute(context);
        } catch (err) {
          return [{
            ruleId: rule.id,
            category: rule.category,
            stage: rule.stage,
            riskLevel: RiskLevel.HIGH,
            status: ValidationStatus.FAIL,
            message: `Rule execution error: ${err instanceof Error ? err.message : String(err)}`,
          }];
        }
      })
    );
    return resultArrays.flat();
  }
}
