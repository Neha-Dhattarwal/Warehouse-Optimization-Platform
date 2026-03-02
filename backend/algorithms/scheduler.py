import time
from typing import List, Dict, Any

def priority_scheduling(tasks: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Optimizes task execution order based on priority levels.
    In this system, a lower priority value indicates higher urgency (Standard Warehouse Convention).
    """
    start_time = time.perf_counter()
    
    # Sort by priority (O(N log N))
    # Tasks with equal priority maintain relative order (stable sort)
    sorted_tasks = sorted(tasks, key=lambda x: x['priority'])
    
    execution_order = [task['id'] for task in sorted_tasks]
    
    current_time = 0
    waiting_times = []
    
    for task in sorted_tasks:
        waiting_times.append(current_time)
        current_time += task['execution_time']
        
    total_completion_time = current_time
    avg_waiting_time = sum(waiting_times) / len(tasks) if tasks else 0
    
    execution_time_ms = (time.perf_counter() - start_time) * 1000
    
    return {
        "execution_order": execution_order,
        "total_completion_time": total_completion_time,
        "average_waiting_time": round(avg_waiting_time, 2),
        "time_ms": round(execution_time_ms, 4)
    }

def sjf_scheduling(tasks: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Shortest Job First (SJF) optimization to minimize average waiting time.
    SJF is mathematically proven to minimize the average wait time for a static set of tasks.
    """
    start_time = time.perf_counter()
    
    # Sort by execution time (shortest first)
    sorted_tasks = sorted(tasks, key=lambda x: x['execution_time'])
    
    execution_order = [task['id'] for task in sorted_tasks]
    
    current_time = 0
    waiting_times = []
    
    for task in sorted_tasks:
        waiting_times.append(current_time)
        current_time += task['execution_time']
        
    total_completion_time = current_time
    avg_waiting_time = sum(waiting_times) / len(tasks) if tasks else 0
    
    execution_time_ms = (time.perf_counter() - start_time) * 1000
    
    return {
        "execution_order": execution_order,
        "total_completion_time": total_completion_time,
        "average_waiting_time": round(avg_waiting_time, 2),
        "time_ms": round(execution_time_ms, 4)
    }

def greedy_scheduling(tasks: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Greedy optimization using Value Density (Priority / Execution Time).
    This heuristic aims to clear the most urgent tasks as quickly as possible, 
    maximizing 'Priority-Seconds' throughput.
    """
    start_time = time.perf_counter()
    
    # Greedy metric: Priority to Time ratio.
    # We want low priority value (high urgency) and low time first.
    # Using reciprocal of priority to treat it as "value".
    # Sort by (1/priority) / time in descending order.
    sorted_tasks = sorted(
        tasks, 
        key=lambda x: (1.0 / x['priority']) / x['execution_time'] if (x['execution_time'] > 0 and x['priority'] > 0) else 0,
        reverse=True
    )
    
    execution_order = [task['id'] for task in sorted_tasks]
    
    current_time = 0
    waiting_times = []
    
    for task in sorted_tasks:
        waiting_times.append(current_time)
        current_time += task['execution_time']
        
    total_completion_time = current_time
    avg_waiting_time = sum(waiting_times) / len(tasks) if tasks else 0
    
    execution_time_ms = (time.perf_counter() - start_time) * 1000
    
    return {
        "execution_order": execution_order,
        "total_completion_time": total_completion_time,
        "average_waiting_time": round(avg_waiting_time, 2),
        "time_ms": round(execution_time_ms, 4)
    }
