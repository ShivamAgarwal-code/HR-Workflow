import { useEffect, useState } from 'react';
import { ApprovalNodeData } from '../../types/workflow';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onUpdate: (data: Partial<ApprovalNodeData>) => void;
}

export default function ApprovalNodeForm({ data, onUpdate }: ApprovalNodeFormProps) {
  const [title, setTitle] = useState(data.title || '');
  const [approverRole, setApproverRole] = useState(data.approverRole || 'Manager');
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(
    data.autoApproveThreshold?.toString() || '0'
  );

  useEffect(() => {
    setTitle(data.title || '');
    setApproverRole(data.approverRole || 'Manager');
    setAutoApproveThreshold(data.autoApproveThreshold?.toString() || '0');
  }, [data]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleApproverRoleChange = (value: string) => {
    setApproverRole(value);
    onUpdate({ approverRole: value });
  };

  const handleThresholdChange = (value: string) => {
    const num = parseInt(value, 10) || 0;
    setAutoApproveThreshold(value);
    onUpdate({ autoApproveThreshold: num });
  };

  return (
    <div className="node-form">
      <h3>Approval Node Configuration</h3>
      
      <div className="form-field">
        <label>Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Enter approval title"
        />
      </div>

      <div className="form-field">
        <label>Approver Role *</label>
        <select
          value={approverRole}
          onChange={(e) => handleApproverRoleChange(e.target.value)}
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="VP">VP</option>
          <option value="CEO">CEO</option>
        </select>
      </div>

      <div className="form-field">
        <label>Auto-Approve Threshold</label>
        <input
          type="number"
          value={autoApproveThreshold}
          onChange={(e) => handleThresholdChange(e.target.value)}
          placeholder="0"
          min="0"
        />
        <small>Auto-approve if score is above this threshold</small>
      </div>
    </div>
  );
}

