from collections import deque
import time
from typing import List, Dict, Any, Set, Tuple

def bfs_search(grid_size: int, start: List[int], end: List[int], obstacles: List[List[int]]) -> Dict[str, Any]:
    start_time = time.perf_counter()
    start = tuple(start)
    end = tuple(end)
    obstacles_set = {tuple(o) for o in obstacles}
    
    queue = deque([start])
    came_from = {start: None}
    visited = {start}
    visited_order = []
    
    while queue:
        current = queue.popleft()
        visited_order.append(list(current))
        
        if current == end:
            path = []
            temp_curr = current
            while temp_curr is not None:
                path.append(list(temp_curr))
                temp_curr = came_from[temp_curr]
            path.reverse()
            
            execution_time = (time.perf_counter() - start_time) * 1000
            return {
                "path": path,
                "distance": len(path),
                "visited_nodes": len(visited),
                "visited_order": visited_order,
                "time_ms": round(execution_time, 4)
            }
            
        for dx, dy in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
            neighbor = (current[0] + dx, current[1] + dy)
            
            if 0 <= neighbor[0] < grid_size and 0 <= neighbor[1] < grid_size:
                if neighbor not in obstacles_set and neighbor not in visited:
                    visited.add(neighbor)
                    came_from[neighbor] = current
                    queue.append(neighbor)
                        
    return {
        "path": [], 
        "distance": 0, 
        "visited_nodes": len(visited), 
        "visited_order": visited_order, 
        "time_ms": round((time.perf_counter() - start_time) * 1000, 4)
    }
