import { EventBus } from './event-bus';
import { DependencyGraph } from './dag';
import { DomainEvent, KernelConfig, ModuleLifecycleStatus } from './types';

export interface Module {
  name: string;
  dependencies: string[];
  initialize: (kernel: Kernel) => Promise<void>;
  shutdown?: () => Promise<void>;
}

export class Kernel {
  private modules: Map<string, Module> = new Map();
  private statuses: Map<string, ModuleLifecycleStatus> = new Map();
  public eventBus: EventBus = new EventBus();
  private eventValidator?: (event: DomainEvent) => boolean;
  private config: KernelConfig;

  constructor(config: KernelConfig = {}) {
    this.config = { strictMode: true, enableEventValidation: true, ...config };
  }

  setEventValidator(validator: (event: DomainEvent) => boolean): void {
    this.eventValidator = validator;
  }

  registerModule(module: Module): void {
    if (this.modules.has(module.name)) {
      throw new Error(`Module ${module.name} already registered`);
    }
    this.modules.set(module.name, module);
    this.statuses.set(module.name, 'REGISTERED');
  }

  async boot(): Promise<void> {
    // Build DAG
    const graph = new DependencyGraph();
    for (const [name, mod] of this.modules.entries()) {
      graph.addNode({ id: name, dependencies: mod.dependencies });
    }
    const order = graph.topologicalSort();

    // Initialize in order
    for (const moduleName of order) {
      const mod = this.modules.get(moduleName);
      if (!mod) continue;
      this.statuses.set(moduleName, 'INITIALIZING');
      await mod.initialize(this);
      this.statuses.set(moduleName, 'RUNNING');
    }
  }

  async publishEvent(event: DomainEvent): Promise<void> {
    if (this.config.enableEventValidation && this.eventValidator) {
      if (!this.eventValidator(event)) {
        throw new Error(`Event ${event.eventType} not registered or invalid`);
      }
    }
    await this.eventBus.publish(event);
  }

  getModuleStatus(name: string): ModuleLifecycleStatus | undefined {
    return this.statuses.get(name);
  }

  async shutdown(): Promise<void> {
    for (const [name, mod] of this.modules.entries()) {
      this.statuses.set(name, 'SHUTTING_DOWN');
      if (mod.shutdown) {
        await mod.shutdown();
      }
    }
    this.statuses.clear();
  }
}
