// src/components/nodes/ToolNode.tsx
'use client';

import React from 'react';

interface ToolNodeProps {
  data: any;
  selected: boolean;
}

export default function ToolNode({ data, selected }: ToolNodeProps) {
  return (
    <div className={`p-4 border-2 rounded-lg bg-green-100 ${
      selected ? 'border-green-500' : 'border-green-300'
    }`}>
      <div className="font-medium text-green-800">{data.label}</div>
      <div className="text-sm text-green-600">Tool Node</div>
      {data.config?.toolName && (
        <div className="text-xs text-green-500 mt-1">Tool: {data.config.toolName}</div>
      )}
    </div>
  );
}
