from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
from typing import Optional
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI()

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OAuth2 Scheme
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Models
class Task(BaseModel):
    title: str
    description: str
    priority: str
    deadline: str
    assignee: str
    status: str = "Pending"

# Routes
@app.get("/")
def read_root():
    return {"message": "Government AI Task Management System (GAITMS)"}

@app.post("/tasks/")
def create_task(task: Task):
    # TODO: Save task to database
    return {"message": "Task created successfully", "task": task}

@app.get("/tasks/")
def get_tasks():
    # TODO: Fetch tasks from database
    return {"tasks": []}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)