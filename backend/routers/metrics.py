from fastapi import APIRouter
from services.monitor_service import monitor

router = APIRouter(prefix="/api/metrics", tags=["monitoring"])

@router.get("/")
async def get_system_metrics():
    """Returns aggregated performance data for the dashboard."""
    return monitor.get_summary()

@router.get("/comparison")
async def get_algorithm_comparison():
    """Returns efficiency benchmarks for different algorithms."""
    return monitor.get_comparison_data()
