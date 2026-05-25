// Records pipeline execution steps for visualization
import type { PipelineContext } from "@creftys/workflow-core";

export interface StepRecord {
  step: string;
  timestamp: number;
  data: Record<string, any>;
  halted: boolean;
}

export class DAGTracer {
  private trace: StepRecord[] = [];

  recordStep(stepName: string, ctx: PipelineContext): void {
    this.trace.push({
      step: stepName,
      timestamp: Date.now(),
      data: { ...ctx.data },
      halted: ctx.halted,
    });
  }

  getTrace(): StepRecord[] {
    return this.trace;
  }

  toDAG(): { nodes: string[]; edges: { from: string; to: string }[] } {
    const nodes = this.trace.map(s => s.step);
    const edges = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      edges.push({ from: nodes[i], to: nodes[i + 1] });
    }
    return { nodes, edges };
  }
}
