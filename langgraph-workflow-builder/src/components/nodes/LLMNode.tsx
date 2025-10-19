// src/components/nodes/LLMNode.tsx
'use client';

import React from 'react';
import BaseNode from './BaseNode';

interface LLMNodeProps {
  data: any;
  selected: boolean;
}

export default function LLMNode({ data, selected }: LLMNodeProps) {
  return (
    <div className={`p-4 border-2 rounded-lg bg-blue-100 ${
      selected ? 'border-blue-500' : 'border-blue-300'
    }`}>
      <div className="font-medium text-blue-800">{data.label}</div>
      <div className="text-sm text-blue-600">LLM Node</div>
      {data.config?.model && (
        <div className="text-xs text-blue-500 mt-1">Model: {data.config.model}</div>
      )}
    </div>
  );
}
