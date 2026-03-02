from fastapi import APIRouter
from models.path_models import PathRequest, PathResponse
from services.path_service import find_path

router = APIRouter(prefix="/api/pathfinding", tags=["pathfinding"])

@router.post("/find-path", response_model=PathResponse)
async def api_find_path(request: PathRequest):
    return find_path(request)
