import { create } from 'zustand';
import { WorkflowNode, WorkflowEdge, WorkflowNodeData, NodeType } from '../types/workflow';
import { Connection, addEdge, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from 'reactflow';

interface WorkflowStore {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNode: WorkflowNode | null;
  
  // Actions
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  deleteEdge: (edgeId: string) => void;
  selectNode: (node: WorkflowNode | null) => void;
  clearSelection: () => void;
}

const createInitialNodeData = (type: NodeType): WorkflowNodeData => {
  switch (type) {
    case 'start':
      return {
        type: 'start',
        label: 'Start',
        title: 'Workflow Start',
      };
    case 'task':
      return {
        type: 'task',
        label: 'Task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
      };
    case 'approval':
      return {
        type: 'approval',
        label: 'Approval',
        title: 'Approval Required',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      };
    case 'automated':
      return {
        type: 'automated',
        label: 'Automated Step',
        title: 'Automated Action',
        actionId: '',
        actionParams: {},
      };
    case 'end':
      return {
        type: 'end',
        label: 'End',
        endMessage: 'Workflow Complete',
        summaryFlag: false,
      };
  }
};

export const useWorkflowStore = create<WorkflowStore>((set, get: () => WorkflowStore) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  
  onConnect: (connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
  },
  
  addNode: (type, position) => {
    const newNode: WorkflowNode = {
      id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: type,
      position,
      data: createInitialNodeData(type),
    };
    
    set({
      nodes: [...get().nodes, newNode],
    });
  },
  
  updateNodeData: (nodeId, data) => {
    set({
      nodes: get().nodes.map(node =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData }
          : node
      ) as WorkflowNode[],
      selectedNode: get().selectedNode?.id === nodeId
        ? { ...get().selectedNode!, data: { ...get().selectedNode!.data, ...data } as WorkflowNodeData } as WorkflowNode
        : get().selectedNode,
    });
  },
  
  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter(n => n.id !== nodeId),
      edges: get().edges.filter(e => e.source !== nodeId && e.target !== nodeId),
      selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode,
    });
  },
  
  deleteEdge: (edgeId) => {
    set({
      edges: get().edges.filter(e => e.id !== edgeId),
    });
  },
  
  selectNode: (node) => set({ selectedNode: node }),
  
  clearSelection: () => set({ selectedNode: null }),
}));

