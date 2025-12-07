import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { TaskNodeData } from '../../types/workflow';

const TaskNode = ({ data, selected }: NodeProps<TaskNodeData>) => {
  return (
    <div
      className={`task-node ${selected ? 'selected' : ''}`}
      style={{
        padding: '16px 20px',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        minWidth: '200px',
        boxShadow: selected 
          ? '0 0 0 2px #4facfe, 0 4px 12px rgba(0,0,0,0.15)' 
          : '0 2px 8px rgba(0,0,0,0.1)',
        border: selected ? '2px solid #4facfe' : '1px solid #e5e7eb',
        transition: 'all 0.2s',
      }}
    >
      <div style={{ 
        fontWeight: 600, 
        fontSize: '14px',
        color: '#111827',
        marginBottom: '8px' 
      }}>
        {data.title || 'Task'}
      </div>
      {data.assignee && (
        <div style={{ 
          fontSize: '12px', 
          color: '#6b7280',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span>👤</span>
          <span>{data.assignee}</span>
        </div>
      )}
      <Handle 
        type="target" 
        position={Position.Top} 
        style={{ 
          background: '#4facfe',
          width: '10px',
          height: '10px',
          border: '2px solid #ffffff'
        }} 
      />
      <Handle 
        type="source" 
        position={Position.Bottom} 
        style={{ 
          background: '#4facfe',
          width: '10px',
          height: '10px',
          border: '2px solid #ffffff'
        }} 
      />
    </div>
  );
};

export default memo(TaskNode);
