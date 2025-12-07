import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { AutomatedStepNodeData } from '../../types/workflow';

const AutomatedStepNode = ({ data, selected }: NodeProps<AutomatedStepNodeData>) => {
  return (
    <div
      className={`automated-node ${selected ? 'selected' : ''}`}
      style={{
        padding: '16px 20px',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        minWidth: '200px',
        boxShadow: selected 
          ? '0 0 0 2px #30cfd0, 0 4px 12px rgba(0,0,0,0.15)' 
          : '0 2px 8px rgba(0,0,0,0.1)',
        border: selected ? '2px solid #30cfd0' : '1px solid #e5e7eb',
        transition: 'all 0.2s',
      }}
    >
      <div style={{ 
        fontWeight: 600, 
        fontSize: '14px',
        color: '#111827',
        marginBottom: '8px' 
      }}>
        {data.title || 'Automated Step'}
      </div>
      {data.actionId && (
        <div style={{ 
          fontSize: '12px', 
          color: '#6b7280',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span>⚙️</span>
          <span>{data.actionId}</span>
        </div>
      )}
      <Handle 
        type="target" 
        position={Position.Top} 
        style={{ 
          background: '#30cfd0',
          width: '10px',
          height: '10px',
          border: '2px solid #ffffff'
        }} 
      />
      <Handle 
        type="source" 
        position={Position.Bottom} 
        style={{ 
          background: '#30cfd0',
          width: '10px',
          height: '10px',
          border: '2px solid #ffffff'
        }} 
      />
    </div>
  );
};

export default memo(AutomatedStepNode);
