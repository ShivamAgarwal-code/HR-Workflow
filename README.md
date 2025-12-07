# HR Workflow Designer

A React-based visual workflow designer for HR processes, built with React Flow. This application allows HR administrators to create, configure, and test internal workflows such as onboarding, leave approval, and document verification.

## Features

### Core Functionality

- **Visual Workflow Canvas**: Drag-and-drop interface powered by React Flow
- **Custom Node Types**:
  - **Start Node**: Workflow entry point with configurable title and metadata
  - **Task Node**: Human tasks with assignee, due date, and custom fields
  - **Approval Node**: Manager/HR approval steps with role-based approvers
  - **Automated Step Node**: System-triggered actions (email, document generation, etc.)
  - **End Node**: Workflow completion with configurable end message

- **Node Configuration Forms**: Dynamic forms for each node type with real-time updates
- **Mock API Integration**: Simulated backend for automations and workflow execution
- **Workflow Testing/Sandbox**: Execute and validate workflows with step-by-step execution logs
- **Workflow Validation**: Automatic validation of workflow structure (start/end nodes, cycles, orphaned nodes)

## Architecture

### Project Structure

```
src/
├── api/
│   └── mockApi.ts          # Mock API layer for automations and simulation
├── components/
│   ├── canvas/
│   │   └── WorkflowCanvas.tsx    # Main React Flow canvas component
│   ├── forms/
│   │   ├── NodeFormPanel.tsx     # Container for node configuration forms
│   │   ├── StartNodeForm.tsx     # Start node configuration form
│   │   ├── TaskNodeForm.tsx      # Task node configuration form
│   │   ├── ApprovalNodeForm.tsx  # Approval node configuration form
│   │   ├── AutomatedStepNodeForm.tsx  # Automated step form
│   │   └── EndNodeForm.tsx       # End node configuration form
│   ├── nodes/
│   │   ├── StartNode.tsx         # Start node visual component
│   │   ├── TaskNode.tsx          # Task node visual component
│   │   ├── ApprovalNode.tsx      # Approval node visual component
│   │   ├── AutomatedStepNode.tsx # Automated step visual component
│   │   ├── EndNode.tsx           # End node visual component
│   │   └── index.ts              # Node types registry
│   ├── sidebar/
│   │   └── NodePalette.tsx       # Draggable node palette
│   └── sandbox/
│       └── WorkflowSandbox.tsx   # Workflow testing panel
├── store/
│   └── workflowStore.ts          # Zustand store for workflow state
├── types/
│   └── workflow.ts               # TypeScript type definitions
├── App.tsx                       # Main application component
├── App.css                       # Application styles
├── main.tsx                      # Application entry point
└── index.css                     # Global styles
```

### Design Decisions

#### State Management
- **Zustand**: Chosen for its simplicity and TypeScript support. The workflow store manages all nodes, edges, and selection state in a single, centralized store.

#### Component Architecture
- **Separation of Concerns**: 
  - Canvas logic is isolated in `WorkflowCanvas`
  - Node rendering is separated from node configuration
  - Forms are modular and reusable
  - API layer is abstracted for easy replacement

#### Node System
- **Type-Safe Node Data**: Each node type has its own TypeScript interface extending a base type
- **Custom Node Components**: Each node type has a dedicated React component for visual representation
- **Dynamic Forms**: Forms are generated based on node type, with shared patterns for extensibility

#### API Layer
- **Mock Implementation**: Uses a simple Promise-based mock API that can be easily replaced with real API calls
- **Simulation Engine**: Implements topological sort to determine execution order
- **Validation**: Built-in workflow validation (start/end nodes, cycles, orphaned nodes)

### Key Abstractions

1. **WorkflowNodeData Union Type**: Type-safe node data that ensures each node type has the correct properties
2. **Node Form Factory Pattern**: Forms are selected dynamically based on node type
3. **Store Actions**: Centralized actions for workflow manipulation (add, update, delete, select)
4. **Simulation Engine**: Graph-based execution simulation with validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository or extract the project files
2. Install dependencies:

```bash
npm install
```

### Running the Application

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Usage

### Creating a Workflow

1. **Add Nodes**: 
   - Click on a node type in the left sidebar to add it to the canvas
   - Or drag a node from the sidebar onto the canvas

2. **Connect Nodes**:
   - Click and drag from a node's output handle (bottom) to another node's input handle (top)

3. **Configure Nodes**:
   - Click on a node to select it
   - The right sidebar will show the configuration form for that node type
   - Fill in the required fields (marked with *)

4. **Test Workflow**:
   - Scroll down in the right sidebar to find the "Workflow Testing / Sandbox" panel
   - Click "Run Simulation" to execute the workflow
   - View the step-by-step execution log

5. **Delete Nodes/Edges**:
   - Double-click a node to delete it (with confirmation)
   - Double-click an edge to delete it (with confirmation)

### Node Types

#### Start Node
- **Required**: Start title
- **Optional**: Metadata (key-value pairs)

#### Task Node
- **Required**: Title, Assignee
- **Optional**: Description, Due date, Custom fields

#### Approval Node
- **Required**: Title, Approver role
- **Optional**: Auto-approve threshold

#### Automated Step Node
- **Required**: Title, Action (selected from available automations)
- **Optional**: Action parameters (dynamic based on selected action)

#### End Node
- **Required**: End message
- **Optional**: Summary flag (boolean)

## Mock API

The application includes a mock API with the following endpoints:

### GET /automations
Returns a list of available automated actions:
```json
[
  {
    "id": "send_email",
    "label": "Send Email",
    "params": ["to", "subject", "body"]
  },
  ...
]
```

### POST /simulate
Accepts a workflow JSON and returns simulation results:
```json
{
  "workflowId": "sim-1234567890",
  "status": "success",
  "steps": [
    {
      "step": 1,
      "nodeId": "node-123",
      "nodeType": "start",
      "status": "completed",
      "message": "Completed start node",
      "timestamp": "2024-01-01T00:00:00.000Z"
    },
    ...
  ],
  "errors": []
}
```

## Extensibility

### Adding New Node Types

1. **Define Type**: Add the node type to `NodeType` union in `types/workflow.ts`
2. **Create Data Interface**: Add interface extending `BaseNodeData`
3. **Create Visual Component**: Add node component in `components/nodes/`
4. **Create Form Component**: Add form component in `components/forms/`
5. **Register**: Add to `nodeTypes` in `components/nodes/index.ts` and update `NodeFormPanel`

### Replacing Mock API

Replace the implementation in `src/api/mockApi.ts` with real API calls. The interface remains the same:
- `getAutomations(): Promise<Automation[]>`
- `simulateWorkflow(workflow: Workflow): Promise<SimulationResult>`

## What's Completed

✅ All required node types (Start, Task, Approval, Automated Step, End)  
✅ Drag-and-drop workflow canvas  
✅ Node connection with edges  
✅ Node selection and editing  
✅ Dynamic configuration forms for each node type  
✅ Mock API layer with automations and simulation  
✅ Workflow testing/sandbox with execution logs  
✅ Workflow validation (start/end nodes, cycles, orphaned nodes)  
✅ Clean, modular architecture  
✅ TypeScript type safety  
✅ Responsive UI with modern styling  

## Future Enhancements (Not Implemented)

Due to time constraints, the following features were not implemented but would be valuable additions:

- **Export/Import**: JSON export/import for workflow persistence
- **Node Templates**: Pre-configured node templates for common workflows
- **Undo/Redo**: History management for workflow edits
- **Visual Validation Errors**: Show validation errors directly on nodes
- **Auto-layout**: Automatic node positioning algorithms
- **Node Version History**: Track changes to node configurations
- **Workflow Library**: Save and reuse common workflow patterns
- **Real-time Collaboration**: Multiple users editing workflows simultaneously
- **Workflow Analytics**: Execution metrics and performance tracking
- **Conditional Branches**: Support for decision nodes and conditional flows

## Technical Stack

- **React 18**: UI framework
- **TypeScript**: Type safety
- **React Flow 11**: Workflow canvas
- **Zustand**: State management
- **Vite**: Build tool and dev server
- **CSS3**: Styling (no CSS framework for minimal dependencies)

## License

This is a prototype/demo project for assessment purposes.

