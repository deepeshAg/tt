// src/components/workflow/Sidebar.tsx
'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { createNode } from '@/lib/node-registry';
import { useWorkflowStore } from '@/store/workflow-store';
import { Play, MessageSquare, Flag } from 'lucide-react';

const nodeTemplates = [
  { type: 'start' as const, label: 'Begin', icon: Play, color: 'bg-green-500', description: 'Start of conversation' },
  { type: 'conversation' as const, label: 'Conversation', icon: MessageSquare, color: 'bg-blue-500', description: 'Agent speaks & listens' },
  { type: 'end' as const, label: 'End', icon: Flag, color: 'bg-red-500', description: 'End conversation' },
];

export default function Sidebar() {
  const addNode = useWorkflowStore((state) => state.addNode);

  const handleAddNode = (type: 'start' | 'conversation' | 'end') => {
    const position = {
      x: Math.random() * 400,
      y: Math.random() * 400,
    };
    const node = createNode(type, position);
    addNode(node);
  };

  return (
    <div className="w-80 border-r bg-white p-4">
      <h2 className="text-xl font-bold mb-4">Node Palette</h2>
      
      <ScrollArea className="h-[calc(100vh-120px)]">
        <div className="space-y-2">
          {nodeTemplates.map((template) => {
            const Icon = template.icon;
            
            return (
              <Card
                key={template.type}
                className="p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleAddNode(template.type)}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${template.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{template.label}</h3>
                    <p className="text-xs text-gray-600 mt-1">{template.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}