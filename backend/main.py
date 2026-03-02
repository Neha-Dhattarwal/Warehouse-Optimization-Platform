from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from routers import pathfinding, scheduling, metrics
from utils.logging import PerformanceLoggingMiddleware, logger

app = FastAPI(
    title="Warehouse Optimization Platform API",
    description="Unified API Layer for Pathfinding and Task Scheduling Engines",
    version="1.0.0"
)

# Global Exception Handler for Production-Level Robustness
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Global Exception caught at {request.url.path}: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "error": "Internal System Optimization Error",
            "detail": str(exc),
            "path": request.url.path
        }
    )

# Performance Monitoring Middleware
app.add_middleware(PerformanceLoggingMiddleware)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers - Unifying the engines
app.include_router(pathfinding.router)
app.include_router(scheduling.router)
app.include_router(metrics.router)

@app.get("/")
@app.get("/api/health")
async def health_check():
    """Enterprise-level heartbeat for monitoring services."""
    return {
        "status": "online",
        "service": "Warehouse Optimization Engine",
        "engines": ["pathfinding", "scheduling"],
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
