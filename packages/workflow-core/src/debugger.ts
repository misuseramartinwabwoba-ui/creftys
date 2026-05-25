import { PipelineContext } from './pipeline';

export interface PipelineStepSnapshot {
  handlerName: string;
  timestamp: number;
  data: Record<string, any>;
  halted: boolean;
}

export class PipelineDebugger {
  private history: PipelineStepSnapshot[] = [];

  record(handlerName: string, ctx: PipelineContext) {
    this.history.push({
      handlerName,
      timestamp: Date.now(),
      data: JSON.parse(JSON.stringify(ctx.data)),
      halted: ctx.halted
    });
  }

  getHistory(): PipelineStepSnapshot[] {
    return this.history;
  }
}
