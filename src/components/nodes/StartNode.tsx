import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { StartNodeData } from '../../types/workflow';

const StartNode = ({ data, selected }: NodeProps<StartNodeData>) => {
  return (
    <div
      className={`start-node ${selected ? 'selected' : ''}`}
      style={{
        padding: '16px 20px',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        minWidth: '180px',
        textAlign: 'center',
        boxShadow: selected 
          ? '0 0 0 2px #667eea, 0 4px 12px rgba(0,0,0,0.15)' 
          : '0 2px 8px rgba(0,0,0,0.1)',
        border: selected ? '2px solid #667eea' : '1px solid #e5e7eb',
        transition: 'all 0.2s',
      }}
    >
      <div style={{ 
        fontWeight: 600, 
        fontSize: '14px',
        color: '#111827',
        marginBottom: '4px' 
      }}>
        {data.title || 'Start'}
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        style={{ 
          background: '#667eea',
          width: '10px',
          height: '10px',
          border: '2px solid #ffffff'
        }} 
      />
    </div>
  );
};

export default memo(StartNode);
