# langgraph-voice-agent/src/api/workflow_api.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict, Any
import json
from pathlib import Path

app = FastAPI()

WORKFLOWS_DIR = Path("workflows")
WORKFLOWS_DIR.mkdir(exist_ok=True)

class WorkflowConfig(BaseModel):
    workflow: Dict[str, Any]

@app.post("/api/workflow/save")
async def save_workflow(config: WorkflowConfig):
    """Save workflow configuration"""
    try:
        workflow_id = config.workflow.get("id", "default")
        filepath = WORKFLOWS_DIR / f"{workflow_id}.json"
        
        with open(filepath, 'w') as f:
            json.dump(config.workflow, f, indent=2)
        
        return {"success": True, "message": "Workflow saved", "id": workflow_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/workflow/load/{workflow_id}")
async def load_workflow(workflow_id: str):
    """Load workflow configuration"""
    try:
        filepath = WORKFLOWS_DIR / f"{workflow_id}.json"
        
        if not filepath.exists():
            raise HTTPException(status_code=404, detail="Workflow not found")
        
        with open(filepath, 'r') as f:
            workflow = json.load(f)
        
        return {"success": True, "workflow": workflow}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/workflow/list")
async def list_workflows():
    """List all saved workflows"""
    try:
        workflows = []
        for filepath in WORKFLOWS_DIR.glob("*.json"):
            workflows.append({
                "id": filepath.stem,
                "name": filepath.stem,
                "path": str(filepath)
            })
        
        return {"success": True, "workflows": workflows}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
