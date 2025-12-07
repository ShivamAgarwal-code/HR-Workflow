import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { EndNodeData } from '../../types/workflow';

const EndNode = ({ data, selected }: NodeProps<EndNodeData>) => {
  return (
    <div
      className={`end-node ${selected ? 'selected' : ''}`}
      style={{
        padding: '16px 20px',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        minWidth: '180px',
        textAlign: 'center',
        boxShadow: selected 
          ? '0 0 0 2px #f093fb, 0 4px 12px rgba(0,0,0,0.15)' 
          : '0 2px 8px rgba(0,0,0,0.1)',
        border: selected ? '2px solid #f093fb' : '1px solid #e5e7eb',
        transition: 'all 0.2s',
      }}
    >
      <div style={{ 
        fontWeight: 600, 
        fontSize: '14px',
        color: '#111827',
        marginBottom: '4px' 
      }}>
        {data.endMessage || 'End'}
      </div>
      <Handle 
        type="target" 
        position={Position.Top} 
        style={{ 
          background: '#f093fb',
          width: '10px',
          height: '10px',
          border: '2px solid #ffffff'
        }} 
      />
    </div>
  );
};

export default memo(EndNode);
