// src/components/nodes/ConversationNode.tsx
'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Card } from '@/components/ui/card';
import { MessageSquare, Play, Flag } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflow-store';
import { NodeData } from '@/store/types';

const ConversationNode = memo(({ data, id, selected }: NodeProps<NodeData>) => {
  const selectNode = useWorkflowStore((state) => state.selectNode);
  const isActive = data.isActive;

  const getIcon = () => {
    if (data.type === 'start') return Play;
    if (data.type === 'end') return Flag;
    return MessageSquare;
  };

  const getColor = () => {
    if (data.type === 'start') return 'bg-green-500';
    if (data.type === 'end') return 'bg-red-500';
    return 'bg-blue-500';
  };

  const Icon = getIcon();
  const color = getColor();

  return (
    <>
      {data.type !== 'start' && (
        <Handle type="target" position={Position.Top} className="w-3 h-3" />
      )}
      
      <Card
        className={`min-w-[250px] cursor-pointer transition-all ${
          isActive
            ? 'ring-4 ring-yellow-400 shadow-2xl animate-pulse bg-yellow-50'
            : selected
            ? 'ring-2 ring-blue-500 shadow-lg'
            : 'hover:shadow-md'
        }`}
        onClick={() => selectNode({ id, data, position: { x: 0, y: 0 }, type: data.type })}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-2 rounded-lg ${color}`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm">{data.label}</div>
              <div className="text-xs text-gray-500">{id}</div>
            </div>
            {isActive && (
              <div className="flex items-center gap-1 text-yellow-600 text-xs font-bold">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                ACTIVE
              </div>
            )}
          </div>

          {data.prompt && (
            <div className="text-xs text-gray-700 mt-2 p-2 bg-gray-50 rounded border border-gray-200 line-clamp-3">
              {data.prompt}
            </div>
          )}

          {data.transitions.length > 0 && (
            <div className="mt-2 text-xs text-gray-500">
              {data.transitions.length} condition(s)
            </div>
          )}
        </div>
      </Card>

      {data.type !== 'end' && (
        <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
      )}
    </>
  );
});

ConversationNode.displayName = 'ConversationNode';

export default ConversationNode;
