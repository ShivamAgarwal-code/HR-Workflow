import { useEffect, useState } from 'react';
import { StartNodeData } from '../../types/workflow';

interface StartNodeFormProps {
  data: StartNodeData;
  onUpdate: (data: Partial<StartNodeData>) => void;
}

export default function StartNodeForm({ data, onUpdate }: StartNodeFormProps) {
  const [title, setTitle] = useState(data.title || '');
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(
    data.metadata
      ? Object.entries(data.metadata).map(([key, value]) => ({ key, value }))
      : []
  );

  useEffect(() => {
    setTitle(data.title || '');
    setMetadata(
      data.metadata
        ? Object.entries(data.metadata).map(([key, value]) => ({ key, value }))
        : []
    );
  }, [data]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleMetadataChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...metadata];
    updated[index] = { ...updated[index], [field]: value };
    setMetadata(updated);
    
    const metadataObj = updated.reduce((acc: Record<string, string>, item) => {
      if (item.key.trim()) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ metadata: metadataObj });
  };

  const addMetadataField = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    const updated = metadata.filter((_item, i) => i !== index);
    setMetadata(updated);
    
    const metadataObj = updated.reduce((acc: Record<string, string>, item) => {
      if (item.key.trim()) {
        acc[item.key] = item.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    onUpdate({ metadata: metadataObj });
  };

  return (
    <div className="node-form">
      <h3>Start Node Configuration</h3>
      
      <div className="form-field">
        <label>Start Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter start title"
        />
      </div>

      <div className="form-field">
        <label>Metadata (Key-Value Pairs)</label>
        {metadata.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <input
              type="text"
              placeholder="Key"
              value={item.key}
              onChange={(e) => handleMetadataChange(index, 'key', e.target.value)}
              style={{ flex: 1 }}
            />
            <input
              type="text"
              placeholder="Value"
              value={item.value}
              onChange={(e) => handleMetadataChange(index, 'value', e.target.value)}
              style={{ flex: 1 }}
            />
            <button
              onClick={() => removeMetadataField(index)}
              style={{ padding: '4px 8px' }}
            >
              ×
            </button>
          </div>
        ))}
        <button onClick={addMetadataField} style={{ marginTop: '8px' }}>
          + Add Metadata
        </button>
      </div>
    </div>
  );
}

