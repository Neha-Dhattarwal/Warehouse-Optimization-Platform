import React, { useState, useEffect, useCallback } from 'react';
import { StatsCard, MotionCard, Button } from '../components/ui';
import { pathfindingApi } from '../services/api';
import { Play, RotateCcw, Box, MapPin, Target, Settings2, Info, FastForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Pathfinding = () => {
    const [gridSize, setGridSize] = useState(20);
    const [grid, setGrid] = useState([]);
    const [start, setStart] = useState([2, 2]);
    const [end, setEnd] = useState([18, 18]);
    const [obstacles, setObstacles] = useState([]);
    const [algorithm, setAlgorithm] = useState('astar');
    const [isRunning, setIsRunning] = useState(false);
    const [editMode, setEditMode] = useState('obstacle'); // obstacle, start, end
    const [metrics, setMetrics] = useState(null);
    const [visitedNodes, setVisitedNodes] = useState([]);
    const [path, setPath] = useState([]);

    const initGrid = useCallback(() => {
        const newGrid = [];
        for (let i = 0; i < gridSize; i++) {
            newGrid.push(Array(gridSize).fill(0));
        }
        setGrid(newGrid);
        setVisitedNodes([]);
        setPath([]);
        setMetrics(null);
    }, [gridSize]);

    useEffect(() => {
        initGrid();
    }, [initGrid]);

    const handleNodeClick = (row, col) => {
        if (isRunning) return;

        if (editMode === 'start') {
            setStart([row, col]);
            setEditMode('obstacle');
        } else if (editMode === 'end') {
            setEnd([row, col]);
            setEditMode('obstacle');
        } else {
            const isObstacle = obstacles.some(o => o[0] === row && o[1] === col);
            if (isObstacle) {
                setObstacles(obstacles.filter(o => !(o[0] === row && o[1] === col)));
            } else {
                if ((row === start[0] && col === start[1]) || (row === end[0] && col === end[1])) return;
                setObstacles([...obstacles, [row, col]]);
            }
        }
    };

    const runPathfinding = async () => {
        setIsRunning(true);
        setVisitedNodes([]);
        setPath([]);
        setMetrics(null);

        try {
            const response = await pathfindingApi.findPath({
                grid_size: gridSize,
                start,
                end,
                obstacles,
                algorithm
            });

            const result = response.data;

            // Step-by-step animation
            const visited = result.visited_order;
            const finalPath = result.path;

            // 1. Animate Exploration (Visited Nodes)
            const visitBatchSize = Math.max(1, Math.floor(visited.length / 50));
            for (let i = 0; i < visited.length; i += visitBatchSize) {
                const batch = visited.slice(i, i + visitBatchSize);
                setVisitedNodes(prev => [...prev, ...batch]);
                await new Promise(resolve => setTimeout(resolve, 10));
            }

            // 2. Animate Final Path
            for (let i = 0; i < finalPath.length; i++) {
                setPath(prev => [...prev, finalPath[i]]);
                await new Promise(resolve => setTimeout(resolve, 30));
            }

            setMetrics(result);

        } catch (error) {
            console.error("Pathfinding error:", error);
        } finally {
            setIsRunning(false);
        }
    };

    const clearGrid = () => {
        setObstacles([]);
        setVisitedNodes([]);
        setPath([]);
        setMetrics(null);
    };

    const isStart = (r, c) => r === start[0] && c === start[1];
    const isEnd = (r, c) => r === end[0] && c === end[1];
    const isObstacle = (r, c) => obstacles.some(o => o[0] === r && o[1] === c);
    const isPath = (r, c) => path.some(p => p[0] === r && p[1] === c);
    const isVisited = (r, c) => visitedNodes.some(v => v[0] === r && v[1] === c);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
            <div className="lg:col-span-1 space-y-6">
                <MotionCard className="space-y-6 border border-slate-300/50 dark:border-slate-800/50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                        <Settings2 size={18} />
                        <h3 className="font-bold">Controls</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs text-slate-500 font-bold uppercase mb-2 block tracking-wider">Algorithm</label>
                            <select
                                value={algorithm}
                                onChange={(e) => setAlgorithm(e.target.value)}
                                className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-sm outline-none focus:border-blue-500 transition-colors text-slate-800 dark:text-slate-100"
                            >
                                <option value="astar">A* Search Solver</option>
                                <option value="dijkstra">Dijkstra's Shortest Path</option>
                                <option value="bfs">Breadth-First Search</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-xs text-slate-500 font-bold uppercase mb-2 block tracking-wider">Grid Interaction</label>
                            <div className="grid grid-cols-3 gap-2">
                                <Button
                                    variant={editMode === 'start' ? 'primary' : 'secondary'}
                                    className="px-0 py-2 flex flex-col items-center gap-1 text-[10px]"
                                    onClick={() => setEditMode('start')}
                                >
                                    <MapPin size={14} /> Start
                                </Button>
                                <Button
                                    variant={editMode === 'end' ? 'primary' : 'secondary'}
                                    className="px-0 py-2 flex flex-col items-center gap-1 text-[10px]"
                                    onClick={() => setEditMode('end')}
                                >
                                    <Target size={14} /> End
                                </Button>
                                <Button
                                    variant={editMode === 'obstacle' ? 'primary' : 'secondary'}
                                    className="px-0 py-2 flex flex-col items-center gap-1 text-[10px]"
                                    onClick={() => setEditMode('obstacle')}
                                >
                                    <Box size={14} /> Block
                                </Button>
                            </div>
                        </div>

                        <div className="pt-4 space-y-2">
                            <Button className="w-full gap-2 shadow-lg shadow-blue-500/20" onClick={runPathfinding} disabled={isRunning}>
                                <Play size={16} /> {isRunning ? 'Processing...' : 'Solve Map'}
                            </Button>
                            <Button variant="outline" className="w-full gap-2" onClick={clearGrid}>
                                <RotateCcw size={16} /> Reset Engine
                            </Button>
                        </div>
                    </div>
                </MotionCard>

                <AnimatePresence>
                    {metrics && (
                        <MotionCard
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-green-500/5 border-green-500/20 dark:bg-emerald-500/5 dark:border-emerald-500/20"
                        >
                            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-4">
                                <Info size={18} />
                                <h3 className="font-bold">Solver Metrics</h3>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 font-medium tracking-tight">Path Efficiency</span>
                                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{metrics.distance} nodes</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 font-medium tracking-tight">Search Latency</span>
                                    <span className="font-mono font-bold text-purple-600 dark:text-purple-400">{metrics.time_ms} ms</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500 font-medium tracking-tight">Nodes Explored</span>
                                    <span className="font-mono font-bold text-amber-600 dark:text-amber-500">{metrics.visited_nodes}</span>
                                </div>
                            </div>
                        </MotionCard>
                    )}
                </AnimatePresence>
            </div>

            <div className="lg:col-span-3 flex flex-col">
                <MotionCard className="flex-1 p-0 overflow-hidden relative bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800">
                    <div
                        className="grid gap-0 h-full w-full"
                        style={{
                            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                            gridTemplateRows: `repeat(${gridSize}, 1fr)`
                        }}
                    >
                        {grid.map((row, rIdx) =>
                            row.map((_, cIdx) => (
                                <motion.div
                                    key={`${rIdx}-${cIdx}`}
                                    onClick={() => handleNodeClick(rIdx, cIdx)}
                                    layout
                                    className={`
                                        grid-node
                                        ${isStart(rIdx, cIdx) ? 'grid-node-start' : ''}
                                        ${isEnd(rIdx, cIdx) ? 'grid-node-end' : ''}
                                        ${isObstacle(rIdx, cIdx) ? 'grid-node-obstacle' : ''}
                                        ${isPath(rIdx, cIdx) ? 'grid-node-path' : ''}
                                        ${!isPath(rIdx, cIdx) && isVisited(rIdx, cIdx) ? 'grid-node-visited' : ''}
                                        ${!isStart(rIdx, cIdx) && !isEnd(rIdx, cIdx) && !isObstacle(rIdx, cIdx) && !isPath(rIdx, cIdx) && !isVisited(rIdx, cIdx) ? 'hover:bg-slate-200 dark:hover:bg-slate-800' : ''}
                                        ${(rIdx + cIdx) % 2 === 0 && !isObstacle(rIdx, cIdx) && !isPath(rIdx, cIdx) && !isStart(rIdx, cIdx) && !isEnd(rIdx, cIdx) ? 'bg-slate-500/5' : ''}
                                    `}
                                />
                            ))
                        )}
                    </div>
                </MotionCard>
                <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest pl-2">
                    <div className="flex items-center gap-2"><div className="w-4 h-4 grid-node-start rounded-sm"></div> Robot Origin</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 grid-node-end rounded-sm"></div> Delivery Zone</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 grid-node-obstacle rounded-sm"></div> Physical Wall</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 grid-node-visited rounded-sm opacity-50"></div> Scanned Area</div>
                    <div className="flex items-center gap-2"><div className="w-4 h-4 grid-node-path rounded-sm"></div> Optimal Path</div>
                </div>
            </div>
        </div>
    );
};

export default Pathfinding;
