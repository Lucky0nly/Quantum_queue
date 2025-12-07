from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Literal
import uvicorn
import os
from utils.execute_cpp import execute_cpp

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InsertRequest(BaseModel):
    value: int
    type: Literal["begin", "end", "pos"]
    index: Optional[int] = None

class DeleteRequest(BaseModel):
    type: Literal["begin", "end", "pos", "value"]
    value: Optional[int] = None
    index: Optional[int] = None

class SearchRequest(BaseModel):
    value: int

class UpdateRequest(BaseModel):
    index: int
    value: int

@app.get("/")
def read_root():
    return {"message": "Data Structure Simulation API"}

def get_executable_name(ds_type: str):
    if ds_type == "sll": return "singly"
    if ds_type == "dll": return "doubly"
    if ds_type == "cll": return "circular"
    raise HTTPException(status_code=400, detail="Invalid data structure type")

def get_state_file(ds_type: str):
    # Absolute path to state file
    base_path = os.path.abspath(os.path.join(os.path.dirname(__file__), 'states'))
    return os.path.join(base_path, f"{ds_type}_state.json")

@app.post("/api/{ds_type}/insert")
def insert_node(ds_type: str, req: InsertRequest):
    exe = get_executable_name(ds_type)
    state_file = get_state_file(ds_type)
    
    args = ["insert", str(req.value), req.type]
    if req.type == "pos":
        if req.index is None:
            raise HTTPException(status_code=400, detail="Index required for insert at pos")
        args.append(str(req.index))
    
    args.append("--state")
    args.append(state_file)
    
    return execute_cpp(exe, args)

@app.post("/api/{ds_type}/delete")
def delete_node(ds_type: str, req: DeleteRequest):
    exe = get_executable_name(ds_type)
    state_file = get_state_file(ds_type)
    
    args = ["delete", req.type]
    if req.type == "pos":
        if req.index is None:
            raise HTTPException(status_code=400, detail="Index required for delete at pos")
        args.append(str(req.index))
    elif req.type == "value":
        if req.value is None:
            raise HTTPException(status_code=400, detail="Value required for delete by value")
        args.append(str(req.value))
        
    args.append("--state")
    args.append(state_file)
    
    return execute_cpp(exe, args)

@app.post("/api/{ds_type}/search")
def search_node(ds_type: str, req: SearchRequest):
    exe = get_executable_name(ds_type)
    state_file = get_state_file(ds_type)
    
    args = ["search", str(req.value)]
    args.append("--state")
    args.append(state_file)
    
    return execute_cpp(exe, args)

@app.get("/api/{ds_type}/traverse")
def traverse_list(ds_type: str):
    exe = get_executable_name(ds_type)
    state_file = get_state_file(ds_type)
    
    args = ["traverse"]
    args.append("--state")
    args.append(state_file)
    
    return execute_cpp(exe, args)

@app.post("/api/{ds_type}/update")
def update_node(ds_type: str, req: UpdateRequest):
    exe = get_executable_name(ds_type)
    state_file = get_state_file(ds_type)
    
    args = ["update", str(req.index), str(req.value)]
    args.append("--state")
    args.append(state_file)
    
    return execute_cpp(exe, args)

@app.post("/api/{ds_type}/reset")
def reset_list(ds_type: str):
    exe = get_executable_name(ds_type)
    state_file = get_state_file(ds_type)
    
    args = ["reset"]
    args.append("--state")
    args.append(state_file)
    
    return execute_cpp(exe, args)

if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
