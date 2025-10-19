// src/lib/node-registry.ts - REPLACE EVERYTHING
import { NodeType, NodeData, Transition } from '@/store/types';

export const createNode = (
  type: NodeType, 
  position: { x: number; y: number }
): any => {
  const id = `${type}_${Date.now()}`;
  
  const nodeData: NodeData = {
    label: type === 'start' ? 'Begin' : type === 'end' ? 'End' : 'Conversation',
    type,
    prompt: type === 'conversation' ? 'Say something to the user...' : undefined,
    transitions: [],
    isActive: false,
  };
  
  return {
    id,
    type,
    position,
    data: nodeData,
  };
};