from algorithms.scheduler import priority_scheduling, sjf_scheduling, greedy_scheduling
from services.monitor_service import monitor

def optimize_schedule(request):
    tasks = [task.dict() for task in request.tasks]
    algorithm = request.algorithm.lower()
    
    result = None
    if algorithm == "priority":
        result = priority_scheduling(tasks)
    elif algorithm == "sjf":
        result = sjf_scheduling(tasks)
    elif algorithm == "greedy":
        result = greedy_scheduling(tasks)
    else:
        result = priority_scheduling(tasks)

    # Record metrics for evaluation
    monitor.record_operation(
        op_type="scheduling",
        algorithm=algorithm,
        time_ms=result["time_ms"],
        metadata={
            "task_count": len(tasks),
            "total_completion_time": result["total_completion_time"],
            "average_waiting_time": result["average_waiting_time"]
        }
    )
    
    return result
