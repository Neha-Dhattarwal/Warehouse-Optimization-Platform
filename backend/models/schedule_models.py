from pydantic import BaseModel, Field
from typing import List

class TaskItem(BaseModel):
    id: int
    execution_time: int = Field(..., gt=0)
    priority: int = Field(..., gt=0)

class ScheduleRequest(BaseModel):
    tasks: List[TaskItem]
    algorithm: str = "priority"

class ScheduleResponse(BaseModel):
    execution_order: List[int]
    total_completion_time: int
    average_waiting_time: float
    time_ms: float
