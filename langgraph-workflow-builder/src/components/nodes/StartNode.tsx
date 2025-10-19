// src/components/nodes/StartNode.tsx
'use client';

import React from 'react';

interface StartNodeProps {
  data: any;
  selected: boolean;
}

export default function StartNode({ data, selected }: StartNodeProps) {
  return (
    <div className={`p-4 border-2 rounded-full bg-green-100 ${
      selected ? 'border-green-500' : 'border-green-300'
    }`}>
      <div className="font-medium text-green-800 text-center">{data.label}</div>
      <div className="text-sm text-green-600 text-center">Start</div>
    </div>
  );
}
