import { useWorkflowStore } from '../../store/workflowStore';
import StartNodeForm from './StartNodeForm';
import TaskNodeForm from './TaskNodeForm';
import ApprovalNodeForm from './ApprovalNodeForm';
import AutomatedStepNodeForm from './AutomatedStepNodeForm';
import EndNodeForm from './EndNodeForm';
import { WorkflowNodeData } from '../../types/workflow';

export default function NodeFormPanel() {
  const { selectedNode, updateNodeData, clearSelection } = useWorkflowStore();

  if (!selectedNode) {
    return (
      <div className="node-form-panel empty">
        <p>Select a node to edit its configuration</p>
      </div>
    );
  }

  const handleUpdate = (data: Partial<WorkflowNodeData>) => {
    updateNodeData(selectedNode.id, data);
  };

  const renderForm = () => {
    switch (selectedNode.data.type) {
      case 'start':
        return <StartNodeForm data={selectedNode.data} onUpdate={handleUpdate} />;
      case 'task':
        return <TaskNodeForm data={selectedNode.data} onUpdate={handleUpdate} />;
      case 'approval':
        return <ApprovalNodeForm data={selectedNode.data} onUpdate={handleUpdate} />;
      case 'automated':
        return <AutomatedStepNodeForm data={selectedNode.data} onUpdate={handleUpdate} />;
      case 'end':
        return <EndNodeForm data={selectedNode.data} onUpdate={handleUpdate} />;
      default:
        return <div>Unknown node type</div>;
    }
  };

  return (
    <div className="node-form-panel">
      <div className="panel-header">
        <h2>Node Configuration</h2>
        <button onClick={clearSelection} className="close-btn">×</button>
      </div>
      <div className="panel-content">
        {renderForm()}
      </div>
    </div>
  );
}

