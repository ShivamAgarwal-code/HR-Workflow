import { useState } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { mockApi } from '../../api/mockApi';
import { SimulationResult, SimulationStep } from '../../types/workflow';

export default function WorkflowSandbox() {
  const { nodes, edges } = useWorkflowStore();
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleRunSimulation = async () => {
    setIsRunning(true);
    setResult(null);

    try {
      const workflow = { nodes, edges };
      const simulationResult = await mockApi.simulateWorkflow(workflow);
      setResult(simulationResult);
    } catch (error) {
      console.error('Simulation failed:', error);
      setResult({
        workflowId: 'error',
        status: 'failed',
        steps: [],
        errors: ['Failed to run simulation'],
      });
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusColor = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'running':
        return '#3b82f6';
      case 'failed':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'running':
        return '⟳';
      case 'failed':
        return '✗';
      default:
        return '○';
    }
  };

  return (
    <div className={`workflow-sandbox ${isExpanded ? 'expanded' : ''}`}>
      <div className="sandbox-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>Workflow Testing / Sandbox</h3>
        <button className="expand-btn">{isExpanded ? '▼' : '▲'}</button>
      </div>

      {isExpanded && (
        <div className="sandbox-content">
          <div className="sandbox-actions">
            <button
              onClick={handleRunSimulation}
              disabled={isRunning || nodes.length === 0}
              className="run-btn"
            >
              {isRunning ? 'Running...' : 'Run Simulation'}
            </button>
            <button
              onClick={() => {
                const workflow = { nodes, edges };
                const json = JSON.stringify(workflow, null, 2);
                navigator.clipboard.writeText(json);
                alert('Workflow JSON copied to clipboard!');
              }}
              className="export-btn"
            >
              Export JSON
            </button>
          </div>

          {result && (
            <div className="simulation-result">
              <div className={`result-status ${result.status}`}>
                <strong>Status:</strong> {result.status.toUpperCase()}
              </div>

              {result.errors && result.errors.length > 0 && (
                <div className="result-errors">
                  <strong>Errors:</strong>
                  <ul>
                    {result.errors.map((error: string, index: number) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.steps.length > 0 && (
                <div className="simulation-steps">
                  <strong>Execution Steps:</strong>
                  <div className="steps-list">
                    {result.steps.map((step: SimulationStep) => (
                      <div
                        key={step.step}
                        className="step-item"
                        style={{
                          borderLeft: `3px solid ${getStatusColor(step.status)}`,
                        }}
                      >
                        <div className="step-header">
                          <span className="step-number">Step {step.step}</span>
                          <span
                            className="step-status"
                            style={{ color: getStatusColor(step.status) }}
                          >
                            {getStatusIcon(step.status)} {step.status}
                          </span>
                        </div>
                        <div className="step-details">
                          <div className="step-node">
                            <strong>Node:</strong> {step.nodeId} ({step.nodeType})
                          </div>
                          <div className="step-message">{step.message}</div>
                          <div className="step-timestamp">
                            {new Date(step.timestamp).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!result && !isRunning && (
            <div className="sandbox-info">
              <p>Click "Run Simulation" to test your workflow execution.</p>
              <p>Workflow will be validated and executed step by step.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

