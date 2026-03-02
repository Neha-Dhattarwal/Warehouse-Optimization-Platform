import logging
import sys
import time
from typing import Callable
from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware

# Structured logging configuration
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)

logger = logging.getLogger("warehouse-api")

class PerformanceLoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        start_time = time.perf_counter()
        
        # Log request receipt
        logger.info(f"Incoming {request.method} request to {request.url.path}")
        
        response = await call_next(request)
        
        process_time = time.perf_counter() - start_time
        logger.info(
            f"Completed {request.method} {request.url.path} | "
            f"Status: {response.status_code} | "
            f"Latency: {process_time*1000:.2f}ms"
        )
        
        # Add headers for performance monitoring
        response.headers["X-Process-Time-Ms"] = str(round(process_time * 1000, 2))
        
        return response

def get_logger(name: str):
    return logging.getLogger(f"warehouse-api.{name}")
