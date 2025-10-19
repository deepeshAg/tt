// src/components/workflow/NodeEditor.tsx - REPLACE COMPLETELY
'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useWorkflowStore } from '@/store/workflow-store';
import { X, Trash2, Plus, GitBranch } from 'lucide-react';
import { Transition } from '@/store/types';

export default function NodeEditor() {
  const {
    selectedNode,
    updateNodePrompt,
    addTransition,
    updateTransition,
    deleteTransition,
    selectNode,
    deleteNode,
    nodes,
  } = useWorkflowStore();

  const [newCondition, setNewCondition] = useState('');

  if (!selectedNode) {
    return (
      <div className="w-96 border-l bg-white p-6 flex items-center justify-center text-gray-500">
        Select a node to edit
      </div>
    );
  }

  const isConversationNode = selectedNode.data.type === 'conversation';
  const availableTargets = nodes.filter(
    (n) => n.id !== selectedNode.id && n.data.type !== 'start'
  );

  const handleAddTransition = () => {
    if (!newCondition.trim()) return;

    const transition: Transition = {
      id: `trans_${Date.now()}`,
      condition: newCondition,
      targetNodeId: '',
    };

    addTransition(selectedNode.id, transition);
    setNewCondition('');
  };

  const handleDelete = () => {
    if (confirm('Delete this node?')) {
      deleteNode(selectedNode.id);
      selectNode(null);
    }
  };

  return (
    <div className="w-96 border-l bg-white flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-lg font-semibold">Edit Node</h2>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={handleDelete} className="text-red-600">
            <Trash2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => selectNode(null)}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {/* Node Info */}
          <div>
            <Label>Node Type</Label>
            <Input value={selectedNode.data.label} disabled className="mt-1" />
          </div>

          <div>
            <Label>Node ID</Label>
            <Input value={selectedNode.id} disabled className="mt-1 text-xs" />
          </div>

          {/* Prompt Editor */}
          {isConversationNode && (
            <div>
              <Label>
                Prompt <span className="text-red-500">*</span>
              </Label>
              <Textarea
                className="mt-1 font-mono text-sm"
                value={selectedNode.data.prompt || ''}
                onChange={(e) => updateNodePrompt(selectedNode.id, e.target.value)}
                placeholder="What should the agent say?"
                rows={6}
              />
              <p className="text-xs text-gray-500 mt-1">
                This is what the agent will say at this step
              </p>
            </div>
          )}

          {/* Transitions/Conditions */}
          {selectedNode.data.type !== 'end' && (
            <div className="border-t pt-4">
              <div className="flex items-center gap-2 mb-3">
                <GitBranch className="w-4 h-4" />
                <Label className="text-base">Transitions</Label>
              </div>

              {/* Existing Transitions */}
              <div className="space-y-2 mb-3">
                {selectedNode.data.transitions.map((transition) => (
                  <Card key={transition.id} className="p-3 bg-gray-50">
                    <div className="space-y-2">
                      <div>
                        <Label className="text-xs">Condition</Label>
                        <Input
                          className="mt-1 text-xs"
                          value={transition.condition}
                          onChange={(e) =>
                            updateTransition(selectedNode.id, transition.id, {
                              condition: e.target.value,
                            })
                          }
                          placeholder="e.g., If customer confirms"
                        />
                      </div>

                      <div>
                        <Label className="text-xs">Go to Node</Label>
                        <select
                          className="w-full mt-1 p-2 border rounded text-xs"
                          value={transition.targetNodeId}
                          onChange={(e) =>
                            updateTransition(selectedNode.id, transition.id, {
                              targetNodeId: e.target.value,
                            })
                          }
                        >
                          <option value="">Select target...</option>
                          {availableTargets.map((node) => (
                            <option key={node.id} value={node.id}>
                              {node.data.label} ({node.id})
                            </option>
                          ))}
                        </select>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-red-600"
                        onClick={() => deleteTransition(selectedNode.id, transition.id)}
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Add New Transition */}
              <div className="space-y-2">
                <Input
                  placeholder="Add new condition..."
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTransition()}
                  className="text-sm"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleAddTransition}
                  disabled={!newCondition.trim()}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Transition
                </Button>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}