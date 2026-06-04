import { CreftysKernel } from '@creftys/platform-core';
import { propertyCoreModule } from '@creftys/property-core';

async function main() {
  const kernel = new CreftysKernel();
  kernel.register(propertyCoreModule);

  await kernel.boot();
  console.log('✅ Creftys OS kernel booted with strict event registry enforcement.');

  const snapshot = {
    kernelVersion: '1.0.0',
    bootedAt: Date.now(),
    modules: Array.from((kernel as any).modules.values()).map((m: any) => ({
      name: m.name,
      version: '1.0.0',
      dependencies: m.dependencies || [],
      order: m.order || 0,
      initCompleted: true,
    })),
  };
  console.log('Module Registry Snapshot:', JSON.stringify(snapshot, null, 2));
}

main().catch(console.error);
