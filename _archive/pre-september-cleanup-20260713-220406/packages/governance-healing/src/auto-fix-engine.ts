// Detects boundary violations and suggests fixes
export interface Violation {
  file: string;
  rule: string;
  message: string;
  autoFix?: () => void;
}

export class AutoFixEngine {
  violations: Violation[] = [];

  scan(): Violation[] {
    // TODO: run boundary-check.cjs and parse output
    // This would automatically detect cross-package /src imports
    // and offer to refactor them.
    return this.violations;
  }

  applyFixes(): void {
    for (const v of this.violations) {
      if (v.autoFix) {
        v.autoFix();
        console.log(`Fixed: ${v.message}`);
      }
    }
  }
}
