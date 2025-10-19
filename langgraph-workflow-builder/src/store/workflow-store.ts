// src/store/workflow-store.ts - REPLACE EVERYTHING
'use client';

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Node, Edge, Connection } from '@xyflow/react';
import { NodeData, WorkflowState, Transition } from './types';
import { applyNodeChanges, applyEdgeChanges } from '@xyflow/react';

interface WorkflowStore extends WorkflowState {
  setNodes: (nodes: Node<NodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: Node<NodeData>) => void;
  updateNodePrompt: (id: string, prompt: string) => void;
  addTransition: (nodeId: string, transition: Transition) => void;
  updateTransition: (nodeId: string, transitionId: string, updates: Partial<Transition>) => void;
  deleteTransition: (nodeId: string, transitionId: string) => void;
  deleteNode: (id: string) => void;
  selectNode: (node: Node<NodeData> | null) => void;
  setActiveNode: (nodeId: string | null) => void;
  setExecuting: (status: boolean) => void;
  clearWorkflow: () => void;
}

export const useWorkflowStore = create<WorkflowStore>()(
  immer((set, get) => ({
    nodes: [],
    edges: [],
    selectedNode: null,
    activeNodeId: null,
    isExecuting: false,

    setNodes: (nodes) => set({ nodes }),
    setEdges: (edges) => set({ edges }),

    onNodesChange: (changes) =>
      set((state) => {
        state.nodes = applyNodeChanges(changes, state.nodes) as Node<NodeData>[];
        
        // Update selected node if it was modified
        if (state.selectedNode) {
          const updatedNode = state.nodes.find(n => n.id === state.selectedNode?.id);
          if (updatedNode) {
            state.selectedNode = updatedNode;
          }
        }
      }),

    onEdgesChange: (changes) =>
      set((state) => {
        state.edges = applyEdgeChanges(changes, state.edges);
      }),

    onConnect: (connection) =>
      set((state) => {
        const edge = {
          id: `e${connection.source}-${connection.target}`,
          source: connection.source!,
          target: connection.target!,
          type: 'smoothstep',
          animated: true,
        };
        state.edges.push(edge);
      }),

    addNode: (node) =>
      set((state) => {
        state.nodes.push(node);
      }),

    updateNodePrompt: (id, prompt) =>
      set((state) => {
        const node = state.nodes.find((n) => n.id === id);
        if (node) {
          node.data = {
            ...node.data,
            prompt: prompt,
          };
        }
        
        // Also update selectedNode if it's the same node
        if (state.selectedNode && state.selectedNode.id === id) {
          state.selectedNode = node || state.selectedNode;
        }
      }),

    addTransition: (nodeId, transition) =>
      set((state) => {
        const node = state.nodes.find((n) => n.id === nodeId);
        if (node) {
          node.data.transitions.push(transition);
        }
        
        // Update selectedNode
        if (state.selectedNode && state.selectedNode.id === nodeId) {
          state.selectedNode = node || state.selectedNode;
        }
      }),

    updateTransition: (nodeId, transitionId, updates) =>
      set((state) => {
        const node = state.nodes.find((n) => n.id === nodeId);
        if (node) {
          const transition = node.data.transitions.find((t) => t.id === transitionId);
          if (transition) {
            Object.assign(transition, updates);
          }
        }
        
        // Update selectedNode
        if (state.selectedNode && state.selectedNode.id === nodeId) {
          state.selectedNode = node || state.selectedNode;
        }
      }),

    deleteTransition: (nodeId, transitionId) =>
      set((state) => {
        const node = state.nodes.find((n) => n.id === nodeId);
        if (node) {
          node.data.transitions = node.data.transitions.filter((t) => t.id !== transitionId);
        }
        
        // Update selectedNode
        if (state.selectedNode && state.selectedNode.id === nodeId) {
          state.selectedNode = node || state.selectedNode;
        }
      }),

    deleteNode: (id) =>
      set((state) => {
        state.nodes = state.nodes.filter((n) => n.id !== id);
        state.edges = state.edges.filter((e) => e.source !== id && e.target !== id);
        if (state.selectedNode?.id === id) {
          state.selectedNode = null;
        }
      }),

    selectNode: (node) => set({ selectedNode: node }),

    setActiveNode: (nodeId) =>
      set((state) => {
        state.activeNodeId = nodeId;
        state.nodes.forEach((node) => {
          node.data.isActive = node.id === nodeId;
        });
      }),

    setExecuting: (status) => set({ isExecuting: status }),

    clearWorkflow: () =>
      set({
        nodes: [],
        edges: [],
        selectedNode: null,
        activeNodeId: null,
        isExecuting: false,
      }),
  }))
);