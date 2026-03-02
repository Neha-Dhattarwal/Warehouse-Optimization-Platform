from algorithms.astar import astar_search
from algorithms.dijkstra import dijkstra_search
from algorithms.bfs import bfs_search
from services.monitor_service import monitor

def find_path(request):
    grid_size = request.grid_size
    start = request.start
    end = request.end
    obstacles = request.obstacles
    algorithm = request.algorithm.lower()
    
    result = None
    if algorithm == "astar":
        result = astar_search(grid_size, start, end, obstacles)
    elif algorithm == "dijkstra":
        result = dijkstra_search(grid_size, start, end, obstacles)
    elif algorithm == "bfs":
        result = bfs_search(grid_size, start, end, obstacles)
    else:
        result = astar_search(grid_size, start, end, obstacles)

    # Record metrics for system analysis
    monitor.record_operation(
        op_type="pathfinding",
        algorithm=algorithm,
        time_ms=result["time_ms"],
        metadata={
            "grid_size": grid_size,
            "path_length": result["distance"],
            "visited_nodes": result["visited_nodes"]
        }
    )
    
    return result
