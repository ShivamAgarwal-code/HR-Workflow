import { Automation, SimulationResult, Workflow } from '../types/workflow';

// Mock automations data
const MOCK_AUTOMATIONS: Automation[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_ticket', label: 'Create Support Ticket', params: ['title', 'description', 'priority'] },
  { id: 'update_status', label: 'Update Status', params: ['status', 'message'] },
  { id: 'send_notification', label: 'Send Notification', params: ['channel', 'message'] },
  { id: 'assign_task', label: 'Assign Task', params: ['assignee', 'taskId'] },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  /**
   * Get available automated actions
   */
  async getAutomations(): Promise<Automation[]> {
    await delay(300);
    return Promise.resolve(MOCK_AUTOMATIONS);
  },

  /**
   * Simulate workflow execution
   */
  async simulateWorkflow(workflow: Workflow): Promise<SimulationResult> {
    await delay(500);
    
    const errors: string[] = [];
    const steps: SimulationResult['steps'] = [];
    
    // Validate workflow structure
    const startNodes = workflow.nodes.filter(n => n.data.type === 'start');
    const endNodes = workflow.nodes.filter(n => n.data.type === 'end');
    
    if (startNodes.length === 0) {
      errors.push('Workflow must have at least one Start node');
    }
    if (startNodes.length > 1) {
      errors.push('Workflow can only have one Start node');
    }
    if (endNodes.length === 0) {
      errors.push('Workflow must have at least one End node');
    }
    
    // Check for cycles (simple check - nodes with no incoming edges should be start nodes)
    const incomingEdges = new Map<string, number>();
    workflow.edges.forEach(edge => {
      incomingEdges.set(edge.target, (incomingEdges.get(edge.target) || 0) + 1);
    });
    
    const orphanNodes = workflow.nodes.filter(
      node => !incomingEdges.has(node.id) && node.data.type !== 'start'
    );
    if (orphanNodes.length > 0) {
      errors.push(`Nodes without incoming connections (except Start): ${orphanNodes.map(n => n.data.label || n.id).join(', ')}`);
    }
    
    if (errors.length > 0) {
      return {
        workflowId: 'sim-' + Date.now(),
        status: 'failed',
        steps: [],
        errors,
      };
    }
    
    // Simulate execution
    const executionOrder = topologicalSort(workflow);
    let stepNumber = 1;
    
    for (const nodeId of executionOrder) {
      const node = workflow.nodes.find(n => n.id === nodeId);
      if (!node) continue;
      
      // Simulate step execution
      steps.push({
        step: stepNumber++,
        nodeId: node.id,
        nodeType: node.data.type,
        status: 'running',
        message: `Executing ${node.data.type} node: ${node.data.label || node.id}`,
        timestamp: new Date().toISOString(),
      });
      
      await delay(200);
      
      // Mark as completed
      steps[steps.length - 1].status = 'completed';
      steps[steps.length - 1].message = `Completed ${node.data.type} node: ${node.data.label || node.id}`;
    }
    
    return {
      workflowId: 'sim-' + Date.now(),
      status: 'success',
      steps,
    };
  },
};

/**
 * Topological sort to determine execution order
 */
function topologicalSort(workflow: Workflow): string[] {
  const graph = new Map<string, string[]>();
  const inDegree = new Map<string, number>();
  
  // Initialize
  workflow.nodes.forEach(node => {
    graph.set(node.id, []);
    inDegree.set(node.id, 0);
  });
  
  // Build graph
  workflow.edges.forEach(edge => {
    const source = graph.get(edge.source);
    if (source) {
      source.push(edge.target);
      inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
    }
  });
  
  // Kahn's algorithm
  const queue: string[] = [];
  const result: string[] = [];
  
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) {
      queue.push(nodeId);
    }
  });
  
  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    result.push(nodeId);
    
    const neighbors = graph.get(nodeId) || [];
    neighbors.forEach(neighborId => {
      const degree = inDegree.get(neighborId)! - 1;
      inDegree.set(neighborId, degree);
      if (degree === 0) {
        queue.push(neighborId);
      }
    });
  }
  
  return result;
}

