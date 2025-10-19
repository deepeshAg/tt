// src/lib/workflow-engine.ts
import { Node, Edge } from '@xyflow/react';
import { NodeData, LangGraphConfig } from '@/store/types';

export function convertToLangGraph(
  nodes: Node<NodeData>[],
  edges: Edge[]
): LangGraphConfig {
  const langGraphNodes = nodes.map((node) => ({
    id: node.id,
    type: node.data.type,
    config: node.data.config,
  }));

  const langGraphEdges = edges.map((edge) => ({
    source: edge.source,
    target: edge.target,
    condition: undefined, // Add condition logic for conditional nodes
  }));

  const startNode = nodes.find((n) => n.data.type === 'start');
  const entryPoint = startNode?.id || nodes[0]?.id || '';

  return {
    nodes: langGraphNodes,
    edges: langGraphEdges,
    entryPoint,
  };
}

export function generatePythonCode(config: LangGraphConfig): string {
  let code = `from langgraph.graph import Graph, StateGraph\nfrom langchain_openai import ChatOpenAI\n\n`;
  
  code += `# Create graph\ngraph = StateGraph()\n\n`;
  
  config.nodes.forEach((node) => {
    if (node.type === 'llm') {
      code += `# ${node.id}\n`;
      code += `def ${node.id}(state):\n`;
      code += `    llm = ChatOpenAI(model="${node.config.model}")\n`;
      code += `    response = llm.invoke("${node.config.systemPrompt}")\n`;
      code += `    return {"messages": [response]}\n\n`;
      code += `graph.add_node("${node.id}", ${node.id})\n\n`;
    }
  });
  
  config.edges.forEach((edge) => {
    code += `graph.add_edge("${edge.source}", "${edge.target}")\n`;
  });
  
  code += `\ngraph.set_entry_point("${config.entryPoint}")\n`;
  code += `app = graph.compile()\n`;
  
  return code;
}
