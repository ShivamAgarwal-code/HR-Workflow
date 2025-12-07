import { useEffect, useState } from 'react';
import { AutomatedStepNodeData } from '../../types/workflow';
import { Automation } from '../../types/workflow';
import { mockApi } from '../../api/mockApi';

interface AutomatedStepNodeFormProps {
  data: AutomatedStepNodeData;
  onUpdate: (data: Partial<AutomatedStepNodeData>) => void;
}

export default function AutomatedStepNodeForm({ data, onUpdate }: AutomatedStepNodeFormProps) {
  const [title, setTitle] = useState(data.title || '');
  const [actionId, setActionId] = useState(data.actionId || '');
  const [actionParams, setActionParams] = useState<Record<string, string>>(
    data.actionParams || {}
  );
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAutomations();
  }, []);

  useEffect(() => {
    setTitle(data.title || '');
    setActionId(data.actionId || '');
    setActionParams(data.actionParams || {});
  }, [data]);

  const loadAutomations = async () => {
    try {
      const result = await mockApi.getAutomations();
      setAutomations(result);
      if (result.length > 0 && !data.actionId) {
        setActionId(result[0].id);
        onUpdate({ actionId: result[0].id });
      }
    } catch (error) {
      console.error('Failed to load automations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleActionChange = (value: string) => {
    setActionId(value);
    const selectedAction = automations.find(a => a.id === value);
    const newParams: Record<string, string> = {};
    if (selectedAction) {
      selectedAction.params.forEach(param => {
        newParams[param] = actionParams[param] || '';
      });
    }
    setActionParams(newParams);
    onUpdate({ actionId: value, actionParams: newParams });
  };

  const handleParamChange = (paramName: string, value: string) => {
    const updated = { ...actionParams, [paramName]: value };
    setActionParams(updated);
    onUpdate({ actionParams: updated });
  };

  const selectedAction = automations.find(a => a.id === actionId);

  if (loading) {
    return <div className="node-form">Loading automations...</div>;
  }

  return (
    <div className="node-form">
      <h3>Automated Step Node Configuration</h3>
      
      <div className="form-field">
        <label>Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter step title"
        />
      </div>

      <div className="form-field">
        <label>Action *</label>
        <select
          value={actionId}
          onChange={(e) => handleActionChange(e.target.value)}
        >
          <option value="">Select an action</option>
          {automations.map(automation => (
            <option key={automation.id} value={automation.id}>
              {automation.label}
            </option>
          ))}
        </select>
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div className="form-field">
          <label>Action Parameters</label>
          {selectedAction.params.map(param => (
            <div key={param} style={{ marginBottom: '8px' }}>
              <input
                type="text"
                placeholder={param}
                value={actionParams[param] || ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

