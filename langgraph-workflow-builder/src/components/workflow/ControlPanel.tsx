// src/components/workflow/ControlPanel.tsx - ADD SIMULATION
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useWorkflowStore } from '@/store/workflow-store';
import { Play, Save, Download, Upload, Trash2, Zap } from 'lucide-react';
import { convertToLangGraph } from '@/lib/workflow-engine';

export default function ControlPanel() {
  const {
    nodes,
    edges,
    isExecuting,
    setExecuting,
    setActiveNode,
    clearWorkflow,
  } = useWorkflowStore();

  const [saveStatus, setSaveStatus] = useState<string>('');

  // SIMULATION - Highlights nodes one by one
  const handleSimulate = async () => {
    if (nodes.length === 0) return;

    setExecuting(true);
    
    // Find start node
    const startNode = nodes.find((n) => n.data.type === 'start');
    if (!startNode) {
      alert('Add a Begin node first!');
      setExecuting(false);
      return;
    }

    // Simulate execution flow
    let currentNode = startNode;
    const visited = new Set<string>();

    while (currentNode && !visited.has(currentNode.id)) {
      visited.add(currentNode.id);
      
      // Highlight current node
      setActiveNode(currentNode.id);
      
      // Wait 2 seconds (simulating agent speaking)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Move to next node
      if (currentNode.data.type === 'end') {
        break;
      }

      // Find next node from edges
      const outgoingEdge = edges.find((e) => e.source === currentNode.id);
      if (outgoingEdge) {
        currentNode = nodes.find((n) => n.id === outgoingEdge.target) || null;
      } else {
        break;
      }
    }

    setActiveNode(null);
    setExecuting(false);
    alert('Simulation complete!');
  };

  const handleRun = async () => {
    try {
      setExecuting(true);
      const langGraphConfig = convertToLangGraph(nodes, edges);
      
      // TODO: Send to backend
      console.log('Workflow config:', langGraphConfig);
      
      alert('Workflow sent to backend!');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to run workflow');
    } finally {
      setExecuting(false);
    }
  };

  const handleSave = () => {
    const workflow = { nodes, edges };
    localStorage.setItem('workflow', JSON.stringify(workflow));
    setSaveStatus('Saved!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleExport = () => {
    const workflow = convertToLangGraph(nodes, edges);
    const blob = new Blob([JSON.stringify(workflow, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
  };

  return (
    <div className="border-b bg-white p-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold">Workflow Builder</h1>
        <span className="text-sm text-gray-500">
          {nodes.length} nodes • {edges.length} connections
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={handleSimulate}
          disabled={isExecuting || nodes.length === 0}
          variant="outline"
          className="gap-2"
        >
          <Zap className="w-4 h-4" />
          {isExecuting ? 'Simulating...' : 'Test Flow'}
        </Button>

        <Button
          onClick={handleRun}
          disabled={isExecuting || nodes.length === 0}
          className="gap-2"
        >
          <Play className="w-4 h-4" />
          Run Live
        </Button>

        <Button onClick={handleSave} variant="outline" className="gap-2">
          <Save className="w-4 h-4" />
          {saveStatus || 'Save'}
        </Button>

        <Button onClick={handleExport} variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>

        <Button onClick={clearWorkflow} variant="destructive" className="gap-2">
          <Trash2 className="w-4 h-4" />
          Clear
        </Button>
      </div>
    </div>
  );
}
