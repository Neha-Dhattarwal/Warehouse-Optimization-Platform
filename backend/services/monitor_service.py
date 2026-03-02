import time
from collections import deque
from typing import Dict, List, Any
from pydantic import BaseModel

class OperationMetric(BaseModel):
    id: str
    type: str  # 'pathfinding' or 'scheduling'
    algorithm: str
    execution_time_ms: float
    timestamp: float
    metadata: Dict[str, Any]

class PerformanceMonitor:
    def __init__(self, max_history: int = 100):
        self.history = deque(maxlen=max_history)
        self.stats = {
            "pathfinding": {"count": 0, "total_time": 0.0, "avg_time": 0.0},
            "scheduling": {"count": 0, "total_time": 0.0, "avg_time": 0.0}
        }

    def record_operation(self, op_type: str, algorithm: str, time_ms: float, metadata: Dict[str, Any] = None):
        metric = OperationMetric(
            id=f"{op_type}_{int(time.time() * 1000)}",
            type=op_type,
            algorithm=algorithm,
            execution_time_ms=time_ms,
            timestamp=time.time(),
            metadata=metadata or {}
        )
        self.history.append(metric)
        
        # Update aggregates
        if op_type in self.stats:
            s = self.stats[op_type]
            s["count"] += 1
            s["total_time"] += time_ms
            s["avg_time"] = s["total_time"] / s["count"]

    def get_summary(self) -> Dict[str, Any]:
        return {
            "aggregates": self.stats,
            "recent_operations": [m.dict() for m in list(self.history)[-10:]],
            "total_operations": len(self.history)
        }

    def get_comparison_data(self) -> List[Dict[str, Any]]:
        # Aggregate by algorithm
        algo_stats = {}
        for m in self.history:
            key = f"{m.type}:{m.algorithm}"
            if key not in algo_stats:
                algo_stats[key] = {"type": m.type, "algorithm": m.algorithm, "times": []}
            algo_stats[key]["times"].append(m.execution_time_ms)
        
        result = []
        for key, data in algo_stats.items():
            result.append({
                "name": data["algorithm"],
                "type": data["type"],
                "avg_time": sum(data["times"]) / len(data["times"]),
                "count": len(data["times"])
            })
        return result

# Singleton instance
monitor = PerformanceMonitor()
