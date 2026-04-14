from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import json
from datetime import datetime
import uuid

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (replace with database later)
pipelines_db = {}
execution_history = {}

# -----------------------------
# Request Schema
# -----------------------------
class Node(BaseModel):
    id: str
    type: str
    data: Optional[Dict[str, Any]] = {}
    position: Optional[Dict[str, float]] = {}

class Edge(BaseModel):
    source: str
    target: str
    id: Optional[str] = None

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class PipelineCreate(BaseModel):
    name: str
    description: Optional[str] = ""
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    id: str
    name: str
    description: str
    nodes: List[Node]
    edges: List[Edge]
    created_at: str
    updated_at: str

class ExecutionLog(BaseModel):
    id: str
    pipeline_id: str
    status: str
    logs: List[Dict[str, Any]]
    created_at: str


# -----------------------------
# DAG CHECK LOGIC (DFS)
# -----------------------------
def is_dag(nodes, edges):
    graph = {node.id: [] for node in nodes}

    for edge in edges:
        graph[edge.source].append(edge.target)

    visited = set()
    rec_stack = set()

    def dfs(node):
        if node in rec_stack:
            return False  # cycle detected

        if node in visited:
            return True

        visited.add(node)
        rec_stack.add(node)

        for neighbor in graph[node]:
            if not dfs(neighbor):
                return False

        rec_stack.remove(node)
        return True

    for node in graph:
        if node not in visited:
            if not dfs(node):
                return False

    return True


# ----- PIPELINE VALIDATION ENDPOINT (Legacy) -----
@app.post('/pipelines/submit')
def parse_pipeline(pipeline: Pipeline):
    """Validate pipeline structure (legacy endpoint)"""
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    dag_status = is_dag(pipeline.nodes, pipeline.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag_status
    }


# ----- PIPELINE MANAGEMENT ENDPOINTS (Phase 1) -----

@app.post('/pipelines', response_model=PipelineResponse)
def create_pipeline(pipeline: PipelineCreate):
    """Create and save a new pipeline"""
    pipeline_id = str(uuid.uuid4())
    now = datetime.now().isoformat()
    
    pipelines_db[pipeline_id] = {
        "id": pipeline_id,
        "name": pipeline.name,
        "description": pipeline.description,
        "nodes": [node.dict() for node in pipeline.nodes],
        "edges": [edge.dict() for edge in pipeline.edges],
        "created_at": now,
        "updated_at": now
    }
    
    return pipelines_db[pipeline_id]


@app.get('/pipelines/{pipeline_id}', response_model=PipelineResponse)
def get_pipeline(pipeline_id: str):
    """Retrieve a saved pipeline"""
    if pipeline_id not in pipelines_db:
        raise HTTPException(status_code=404, detail="Pipeline not found")
    return pipelines_db[pipeline_id]


@app.get('/pipelines')
def list_pipelines():
    """List all saved pipelines"""
    return list(pipelines_db.values())


@app.put('/pipelines/{pipeline_id}', response_model=PipelineResponse)
def update_pipeline(pipeline_id: str, pipeline: PipelineCreate):
    """Update an existing pipeline"""
    if pipeline_id not in pipelines_db:
        raise HTTPException(status_code=404, detail="Pipeline not found")
    
    now = datetime.now().isoformat()
    pipelines_db[pipeline_id].update({
        "name": pipeline.name,
        "description": pipeline.description,
        "nodes": [node.dict() for node in pipeline.nodes],
        "edges": [edge.dict() for edge in pipeline.edges],
        "updated_at": now
    })
    
    return pipelines_db[pipeline_id]


@app.delete('/pipelines/{pipeline_id}')
def delete_pipeline(pipeline_id: str):
    """Delete a pipeline"""
    if pipeline_id not in pipelines_db:
        raise HTTPException(status_code=404, detail="Pipeline not found")
    del pipelines_db[pipeline_id]
    return {"message": "Pipeline deleted"}


# ----- PIPELINE EXECUTION ENDPOINTS -----

@app.post('/pipelines/{pipeline_id}/execute')
def execute_pipeline(pipeline_id: str):
    """Execute a pipeline and return logs"""
    if pipeline_id not in pipelines_db:
        raise HTTPException(status_code=404, detail="Pipeline not found")
    
    pipeline = pipelines_db[pipeline_id]
    nodes = [Node(**n) for n in pipeline["nodes"]]
    edges = [Edge(**e) for e in pipeline["edges"]]
    
    # Validate DAG
    if not is_dag(nodes, edges):
        raise HTTPException(status_code=400, detail="Pipeline contains cycles")
    
    execution_id = str(uuid.uuid4())
    logs = []
    
    # Execute nodes in topological order (simple mock execution)
    for node in nodes:
        log_entry = {
            "node_id": node.id,
            "node_type": node.type,
            "status": "success",
            "timestamp": datetime.now().isoformat(),
            "output": f"Mock execution of {node.type} node"
        }
        logs.append(log_entry)
    
    execution_history[execution_id] = {
        "id": execution_id,
        "pipeline_id": pipeline_id,
        "status": "completed",
        "logs": logs,
        "created_at": datetime.now().isoformat()
    }
    
    return execution_history[execution_id]


@app.get('/executions/{execution_id}', response_model=ExecutionLog)
def get_execution_logs(execution_id: str):
    """Retrieve execution logs"""
    if execution_id not in execution_history:
        raise HTTPException(status_code=404, detail="Execution not found")
    return execution_history[execution_id]


@app.get('/pipelines/{pipeline_id}/executions')
def get_pipeline_executions(pipeline_id: str):
    """Get all execution logs for a pipeline"""
    return [
        exec_log for exec_log in execution_history.values()
        if exec_log["pipeline_id"] == pipeline_id
    ]