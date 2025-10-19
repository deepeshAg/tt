// src/components/nodes/ConditionalNode.tsx
'use client';

import React from 'react';

interface ConditionalNodeProps {
  data: any;
  selected: boolean;
}

export default function ConditionalNode({ data, selected }: ConditionalNodeProps) {
  return (
    <div className={`p-4 border-2 rounded-lg bg-yellow-100 ${
      selected ? 'border-yellow-500' : 'border-yellow-300'
    }`}>
      <div className="font-medium text-yellow-800">{data.label}</div>
      <div className="text-sm text-yellow-600">Conditional Node</div>
      {data.config?.condition && (
        <div className="text-xs text-yellow-500 mt-1">Condition: {data.config.condition}</div>
      )}
    </div>
  );
}
