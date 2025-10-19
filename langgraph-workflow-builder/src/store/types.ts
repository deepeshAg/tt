// src/store/types.ts - REPLACE EVERYTHING
import { Node, Edge } from '@xyflow/react';

export type NodeType = 'start' | 'conversation' | 'end';

export interface Transition {
  id: string;
  condition: string;
  targetNodeId: string;
}

export interface NodeData {
  label: string;
  type: NodeType;
  prompt?: string;  // What the agent says
  transitions: Transition[];  // Conditions to move to next node
  isActive?: boolean;  // For real-time highlighting
}

export interface WorkflowState {
  nodes: Node<NodeData>[];
  edges: Edge[];
  selectedNode: Node<NodeData> | null;
  activeNodeId: string | null;  // Which node is currently executing
  isExecuting: boolean;
}