// src/components/workflow/WorkflowCanvas.tsx
'use client';

import React from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  ConnectionMode,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflowStore } from '@/store/workflow-store';
import ConversationNode from '../nodes/ConversationNode';

const nodeTypes = {
  start: ConversationNode,
  conversation: ConversationNode,
  end: ConversationNode,
};

export default function WorkflowCanvas() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = useWorkflowStore();

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        className="bg-gray-50"
      >
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        <Controls />
        <MiniMap nodeColor={(node: any) => {
          if (node.data.isActive) return '#facc15';
          if (node.data.type === 'start') return '#22c55e';
          if (node.data.type === 'end') return '#ef4444';
          return '#3b82f6';
        }} />
      </ReactFlow>
    </div>
  );
}