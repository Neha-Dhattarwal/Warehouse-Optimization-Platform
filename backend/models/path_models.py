from pydantic import BaseModel, Field
from typing import List

class PathRequest(BaseModel):
    grid_size: int = Field(20, ge=5, le=100)
    start: List[int] # [row, col]
    end: List[int]
    obstacles: List[List[int]]
    algorithm: str = "astar"

class PathResponse(BaseModel):
    path: List[List[int]]
    distance: int
    visited_nodes: int
    visited_order: List[List[int]]
    time_ms: float
