import type { DomainEvent } from "@creftys/shared-types";
import { PipelineDebugger } from "./debugger";

export interface PipelineContext {
  event: DomainEvent;
  data: Record<string, any>;
  halted: boolean;
}

export type PipelineHandler = (ctx: PipelineContext) => Promise<PipelineContext>;

export class Pipeline {
  private handlers: PipelineHandler[] = [];
  private debugger?: PipelineDebugger;

  use(handler: PipelineHandler): this {
    this.handlers.push(handler);
    return this;
  }

  enableDebugging(dbg: PipelineDebugger) {
    this.debugger = dbg;
    return this;
  }

  async execute(initialEvent: DomainEvent): Promise<PipelineContext> {
    let ctx: PipelineContext = {
      event: initialEvent,
      data: {},
      halted: false,
    };

    for (const handler of this.handlers) {
      if (ctx.halted) break;
      ctx = await handler(ctx);
      
      if (this.debugger) {
        this.debugger.record(handler.name || "anonymous-handler", ctx);
      }
    }
    return ctx;
  }
}
