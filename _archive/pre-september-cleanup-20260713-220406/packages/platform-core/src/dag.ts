export interface GraphNode<T = string> {
  id: string;
  data?: T;
  dependencies: string[];
}

export class DependencyGraph<T = string> {
  private nodes: Map<string, GraphNode<T>> = new Map();

  addNode(node: GraphNode<T>): void {
    this.nodes.set(node.id, node);
  }

  topologicalSort(): string[] {
    const visited = new Set<string>();
    const stack: string[] = [];
    const visiting = new Set<string>();

    const dfs = (nodeId: string): void => {
      if (visited.has(nodeId)) return;
      if (visiting.has(nodeId)) {
        throw new Error(`Circular dependency detected: ${nodeId}`);
      }
      visiting.add(nodeId);
      const node = this.nodes.get(nodeId);
      if (node) {
        for (const dep of node.dependencies) {
          dfs(dep);
        }
      }
      visiting.delete(nodeId);
      visited.add(nodeId);
      stack.push(nodeId);
    };

    for (const nodeId of this.nodes.keys()) {
      if (!visited.has(nodeId)) {
        dfs(nodeId);
      }
    }
    return stack;
  }
}
