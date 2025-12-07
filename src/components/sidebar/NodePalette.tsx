import React, { useCallback } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { NodeType } from '../../types/workflow';

interface NodeTypeInfo {
  type: NodeType;
  label: string;
  icon: string;
  color: string;
}

const nodeTypes: NodeTypeInfo[] = [
  { type: 'start', label: 'Start', icon: '▶', color: '#667eea' },
  { type: 'task', label: 'Task', icon: '📋', color: '#4facfe' },
  { type: 'approval', label: 'Approval', icon: '✓', color: '#fa709a' },
  { type: 'automated', label: 'Automated', icon: '⚙', color: '#30cfd0' },
  { type: 'end', label: 'End', icon: '■', color: '#f093fb' },
];

export default function NodePalette() {
  const { addNode } = useWorkflowStore();

  const onDragStart = useCallback((event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleClick = useCallback((nodeType: NodeType) => {
    // Add node at center of viewport (approximate)
    const position = {
      x: window.innerWidth / 2 - 100,
      y: window.innerHeight / 2 - 50,
    };
    addNode(nodeType, position);
  }, [addNode]);

  return (
    <div className="node-palette">
      <h3>Node Types</h3>
      <div className="node-palette-list">
        {nodeTypes.map((nodeType) => (
          <div
            key={nodeType.type}
            className="palette-node"
            draggable
            onDragStart={(e) => onDragStart(e, nodeType.type)}
            onClick={() => handleClick(nodeType.type)}
            style={{
              borderLeft: `4px solid ${nodeType.color}`,
            }}
          >
            <span className="palette-icon">{nodeType.icon}</span>
            <span className="palette-label">{nodeType.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
