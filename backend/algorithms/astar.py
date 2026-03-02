import heapq
import time
from typing import List, Dict, Any, Set, Tuple

def heuristic(a: Tuple[int, int], b: Tuple[int, int]) -> int:
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def astar_search(grid_size: int, start: List[int], end: List[int], obstacles: List[List[int]]) -> Dict[str, Any]:
    start_time = time.perf_counter()
    start = tuple(start)
    end = tuple(end)
    obstacles_set = {tuple(o) for o in obstacles}
    
    pq = [(0, start)]
    came_from = {}
    cost_so_far = {start: 0}
    visited = set()
    visited_order = []
    
    while pq:
        _, current = heapq.heappop(pq)
        
        if current == end:
            path = []
            temp_curr = current
            while temp_curr in came_from:
                path.append(list(temp_curr))
                temp_curr = came_from[temp_curr]
            path.append(list(start))
            path.reverse()
            
            execution_time = (time.perf_counter() - start_time) * 1000
            return {
                "path": path,
                "distance": len(path),
                "visited_nodes": len(visited),
                "visited_order": visited_order,
                "time_ms": round(execution_time, 4)
            }
            
        if current in visited:
            continue
        visited.add(current)
        visited_order.append(list(current))
        
        for dx, dy in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
            neighbor = (current[0] + dx, current[1] + dy)
            
            if 0 <= neighbor[0] < grid_size and 0 <= neighbor[1] < grid_size:
                if neighbor not in obstacles_set:
                    new_cost = cost_so_far[current] + 1
                    if neighbor not in cost_so_far or new_cost < cost_so_far[neighbor]:
                        cost_so_far[neighbor] = new_cost
                        priority = new_cost + heuristic(neighbor, end)
                        heapq.heappush(pq, (priority, neighbor))
                        came_from[neighbor] = current
                        
    return {
        "path": [], 
        "distance": 0, 
        "visited_nodes": len(visited), 
        "visited_order": visited_order, 
        "time_ms": round((time.perf_counter() - start_time) * 1000, 4)
    }
