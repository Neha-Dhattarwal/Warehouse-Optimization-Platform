from fastapi import APIRouter
from models.schedule_models import ScheduleRequest, ScheduleResponse
from services.schedule_service import optimize_schedule

router = APIRouter(prefix="/api/scheduling", tags=["scheduling"])

@router.post("/optimize", response_model=ScheduleResponse)
async def api_optimize_schedule(request: ScheduleRequest):
    return optimize_schedule(request)
