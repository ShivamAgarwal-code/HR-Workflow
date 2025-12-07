import { useEffect, useState } from 'react';
import { EndNodeData } from '../../types/workflow';

interface EndNodeFormProps {
  data: EndNodeData;
  onUpdate: (data: Partial<EndNodeData>) => void;
}

export default function EndNodeForm({ data, onUpdate }: EndNodeFormProps) {
  const [endMessage, setEndMessage] = useState(data.endMessage || '');
  const [summaryFlag, setSummaryFlag] = useState(data.summaryFlag || false);

  useEffect(() => {
    setEndMessage(data.endMessage || '');
    setSummaryFlag(data.summaryFlag || false);
  }, [data]);

  const handleEndMessageChange = (value: string) => {
    setEndMessage(value);
    onUpdate({ endMessage: value });
  };

  const handleSummaryFlagChange = (value: boolean) => {
    setSummaryFlag(value);
    onUpdate({ summaryFlag: value });
  };

  return (
    <div className="node-form">
      <h3>End Node Configuration</h3>
      
      <div className="form-field">
        <label>End Message *</label>
        <input
          type="text"
          value={endMessage}
          onChange={(e) => handleEndMessageChange(e.target.value)}
          placeholder="Enter end message"
        />
      </div>

      <div className="form-field">
        <label>
          <input
            type="checkbox"
            checked={summaryFlag}
            onChange={(e) => handleSummaryFlagChange(e.target.checked)}
          />
          {' '}Summary Flag
        </label>
        <small>Enable summary generation for this workflow</small>
      </div>
    </div>
  );
}

