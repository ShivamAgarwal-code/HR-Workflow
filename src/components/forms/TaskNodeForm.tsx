import { useEffect, useState } from 'react';
import { TaskNodeData } from '../../types/workflow';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onUpdate: (data: Partial<TaskNodeData>) => void;
}

export default function TaskNodeForm({ data, onUpdate }: TaskNodeFormProps) {
  const [title, setTitle] = useState(data.title || '');
  const [description, setDescription] = useState(data.description || '');
  const [assignee, setAssignee] = useState(data.assignee || '');
  const [dueDate, setDueDate] = useState(data.dueDate || '');
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>(
    data.customFields
      ? Object.entries(data.customFields).map(([key, value]) => ({ key, value }))
      : []
  );

  useEffect(() => {
    setTitle(data.title || '');
    setDescription(data.description || '');
    setAssignee(data.assignee || '');
    setDueDate(data.dueDate || '');
    setCustomFields(
      data.customFields
        ? Object.entries(data.customFields).map(([key, value]) => ({ key, value }))
        : []
    );
  }, [data]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    onUpdate({ description: value });
  };

  const handleAssigneeChange = (value: string) => {
    setAssignee(value);
    onUpdate({ assignee: value });
  };

  const handleDueDateChange = (value: string) => {
    setDueDate(value);
    onUpdate({ dueDate: value });
  };

  const handleCustomFieldChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...customFields];
    updated[index] = { ...updated[index], [field]: value };
    setCustomFields(updated);
    
    const customFieldsObj = updated.reduce((acc: Record<string, string>, item) => {
      if (item.key.trim()) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ customFields: customFieldsObj });
  };

  const addCustomField = () => {
    setCustomFields([...customFields, { key: '', value: '' }]);
  };

  const removeCustomField = (index: number) => {
    const updated = customFields.filter((_item, i) => i !== index);
    setCustomFields(updated);
    
    const customFieldsObj = updated.reduce((acc: Record<string, string>, item) => {
      if (item.key.trim()) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ customFields: customFieldsObj });
  };

  return (
    <div className="node-form">
      <h3>Task Node Configuration</h3>
      
      <div className="form-field">
        <label>Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter task title"
        />
      </div>

      <div className="form-field">
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => handleDescriptionChange(e.target.value)}
          placeholder="Enter task description"
          rows={3}
        />
      </div>

      <div className="form-field">
        <label>Assignee *</label>
        <input
          type="text"
          value={assignee}
          onChange={(e) => handleAssigneeChange(e.target.value)}
          placeholder="Enter assignee name"
        />
      </div>

      <div className="form-field">
        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => handleDueDateChange(e.target.value)}
        />
      </div>

      <div className="form-field">
        <label>Custom Fields (Key-Value)</label>
        {customFields.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <input
              type="text"
              placeholder="Key"
              value={item.key}
              onChange={(e) => handleCustomFieldChange(index, 'key', e.target.value)}
              style={{ flex: 1 }}
            />
            <input
              type="text"
              placeholder="Value"
              value={item.value}
              onChange={(e) => handleCustomFieldChange(index, 'value', e.target.value)}
              style={{ flex: 1 }}
            />
            <button
              onClick={() => removeCustomField(index)}
              style={{ padding: '4px 8px' }}
            >
              ×
            </button>
          </div>
        ))}
        <button onClick={addCustomField} style={{ marginTop: '8px' }}>
          + Add Custom Field
        </button>
      </div>
    </div>
  );
}

