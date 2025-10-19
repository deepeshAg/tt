// src/components/nodes/BaseNode.tsx
'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Card } from '@/components/ui/card';
import { useWorkflowStore } from '@/store/workflow-store';
import * as Icons from 'lucide-react';
import { NodeData } from '@/store/types';

interface BaseNodeProps extends NodeProps {
  icon: keyof typeof Icons;
  color: string;
}

const BaseNode = memo(({ data, id, selected, icon, color }: BaseNodeProps) => {
  const selectNode = useWorkflowStore((state) => state.selectNode);
  const Icon = Icons[icon] as React.ComponentType<any>;

  return (
    <Card
      className={`min-w-[200px] cursor-pointer transition-all ${
        selected ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'
      }`}
      onClick={() => selectNode({ id, data, position: { x: 0, y: 0 }, type: data.type })}
    >
      {data.type !== 'start' && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 !bg-gray-400"
        />
      )}
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-semibold text-sm">{data.label}</div>
            <div className="text-xs text-gray-500">{data.type}</div>
          </div>
        </div>
        
        {data.config.description && (
          <div className="text-xs text-gray-600 mt-2">
            {data.config.description}
          </div>
        )}
      </div>
      
      {data.type !== 'end' && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 !bg-gray-400"
        />
      )}
    </Card>
  );
});

BaseNode.displayName = 'BaseNode';

export default BaseNode;
