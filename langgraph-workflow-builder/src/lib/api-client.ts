// langgraph-workflow-builder/src/lib/api-client.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const LANGGRAPH_URL = process.env.NEXT_PUBLIC_LANGGRAPH_URL || 'http://localhost:2024';

export class WorkflowAPI {
  static async saveWorkflow(workflow: any) {
    const response = await fetch(`${API_BASE_URL}/api/workflow/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflow }),
    });
    return response.json();
  }

  static async loadWorkflow(workflowId: string) {
    const response = await fetch(`${API_BASE_URL}/api/workflow/load/${workflowId}`);
    return response.json();
  }

  static async listWorkflows() {
    const response = await fetch(`${API_BASE_URL}/api/workflow/list`);
    return response.json();
  }

  static async executeWorkflow(workflow: any, input: string) {
    const response = await fetch(`${LANGGRAPH_URL}/invoke`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        workflow,
        input: { messages: [{ role: 'user', content: input }] }
      }),
    });
    return response.json();
  }

  static async deployWorkflow(workflow: any) {
    const response = await fetch(`${API_BASE_URL}/api/workflow/deploy`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflow }),
    });
    return response.json();
  }
}
