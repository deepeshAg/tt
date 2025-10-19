// src/components/nodes/EndNode.tsx
'use client';

import React from 'react';

interface EndNodeProps {
  data: any;
  selected: boolean;
}

export default function EndNode({ data, selected }: EndNodeProps) {
  return (
    <div className={`p-4 border-2 rounded-full bg-red-100 ${
      selected ? 'border-red-500' : 'border-red-300'
    }`}>
      <div className="font-medium text-red-800 text-center">{data.label}</div>
      <div className="text-sm text-red-600 text-center">End</div>
    </div>
  );
}
