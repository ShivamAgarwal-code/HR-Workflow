import { useState } from 'react';
import WorkflowCanvas from './components/canvas/WorkflowCanvas';
import NodePalette from './components/sidebar/NodePalette';
import NodeFormPanel from './components/forms/NodeFormPanel';
import WorkflowSandbox from './components/sandbox/WorkflowSandbox';
import './App.css';

function App() {
  const [showFormPanel, setShowFormPanel] = useState(true);

  return (
    <div className="app">
      <header className="app-header">
        <h1>HR Workflow Designer</h1>
        <p>Design and test internal HR workflows visually</p>
      </header>

      <div className="app-layout">
        <aside className="app-sidebar left">
          <NodePalette />
        </aside>

        <main className="app-main">
          <WorkflowCanvas />
        </main>

        <aside className={`app-sidebar right ${showFormPanel ? 'visible' : 'hidden'}`}>
          <div className="sidebar-toggle">
            <button onClick={() => setShowFormPanel(!showFormPanel)}>
              {showFormPanel ? '◀' : '▶'}
            </button>
          </div>
          {showFormPanel && (
            <>
              <NodeFormPanel />
              <WorkflowSandbox />
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;
