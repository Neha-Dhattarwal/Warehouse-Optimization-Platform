import React, { useState } from 'react';
import { StatsCard, MotionCard, Button } from '../components/ui';
import { schedulingApi } from '../services/api';
import { Plus, Trash2, Zap, Clock, BarChart4, ListTodo } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Scheduling = () => {
    const [tasks, setTasks] = useState([
        { id: 1, execution_time: 5, priority: 2 },
        { id: 2, execution_time: 2, priority: 5 },
        { id: 3, execution_time: 8, priority: 1 },
    ]);
    const [algorithm, setAlgorithm] = useState('priority');
    const [results, setResults] = useState(null);
    const [isOptimizing, setIsOptimizing] = useState(false);

    const addTask = () => {
        const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
        setTasks([...tasks, { id: newId, execution_time: 5, priority: 3 }]);
    };

    const removeTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const updateTask = (id, field, value) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, [field]: parseInt(value) || 0 } : t));
    };

    const handleOptimize = async () => {
        setIsOptimizing(true);
        try {
            const response = await schedulingApi.optimize({
                tasks,
                algorithm
            });
            setResults(response.data);
        } catch (error) {
            console.error("Optimization error:", error);
        } finally {
            setIsOptimizing(false);
        }
    };

    const sortedTasksForGantt = results ? results.execution_order.map(id => tasks.find(t => t.id === id)) : [];

    // Calculate cumulative time for Gantt positioning
    let currentTime = 0;
    const ganttData = sortedTasksForGantt.map(task => {
        const start = currentTime;
        currentTime += task.execution_time;
        return { ...task, start, end: currentTime };
    });

    const totalTime = ganttData.length > 0 ? ganttData[ganttData.length - 1].end : 0;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
                <MotionCard className="space-y-6 border border-slate-300/50 dark:border-slate-800/50 shadow-sm dark:shadow-none">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                            <ListTodo size={18} />
                            <h3 className="font-bold">Task Configuration</h3>
                        </div>
                        <Button variant="outline" className="p-2 h-8 w-8 rounded-lg" onClick={addTask}>
                            <Plus size={16} />
                        </Button>
                    </div>

                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        <AnimatePresence mode="popLayout">
                            {tasks.map((task) => (
                                <motion.div
                                    key={task.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="p-3 bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50 flex flex-col gap-3"
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-500 uppercase">Process #{task.id}</span>
                                        <button onClick={() => removeTask(task.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-[10px] text-slate-500 font-bold block mb-1">Compute Time</label>
                                            <input
                                                type="number"
                                                value={task.execution_time}
                                                onChange={(e) => updateTask(task.id, 'execution_time', e.target.value)}
                                                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-1.5 text-xs outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] text-slate-500 font-bold block mb-1">Priority Lvl</label>
                                            <input
                                                type="number"
                                                value={task.priority}
                                                onChange={(e) => updateTask(task.id, 'priority', e.target.value)}
                                                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-1.5 text-xs outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <div>
                            <label className="text-xs text-slate-500 font-bold uppercase mb-2 block tracking-wider">Optimization Engine</label>
                            <select
                                value={algorithm}
                                onChange={(e) => setAlgorithm(e.target.value)}
                                className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-sm outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                            >
                                <option value="priority">Priority Weighted Scheduler</option>
                                <option value="sjf">Shortest Job First (SJF)</option>
                                <option value="greedy">Greedy Resource Allocation</option>
                            </select>
                        </div>
                        <Button className="w-full gap-2 shadow-lg shadow-blue-500/20" onClick={handleOptimize} disabled={isOptimizing || tasks.length === 0}>
                            <Zap size={16} /> {isOptimizing ? 'Optimizing...' : 'Run Solver'}
                        </Button>
                    </div>
                </MotionCard>

                <AnimatePresence>
                    {results && (
                        <MotionCard
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-blue-600/5 border-blue-600/20 dark:bg-blue-500/5 dark:border-blue-500/20"
                        >
                            <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2">
                                <Clock size={16} /> Performance Metrics
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">Avg. Wait Time</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{results.average_waiting_time}s</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">Total Pipeline Span</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{results.total_completion_time}s</p>
                                </div>
                                <div className="col-span-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Engine Compute Latency</p>
                                    <p className="text-xs font-mono text-purple-600 dark:text-purple-400 font-bold">{results.time_ms} ms</p>
                                </div>
                            </div>
                        </MotionCard>
                    )}
                </AnimatePresence>
            </div>

            <div className="lg:col-span-2 space-y-6">
                <MotionCard className="min-h-[500px] flex flex-col border border-slate-300/50 dark:border-slate-800/50 shadow-sm dark:shadow-none">
                    <div className="flex items-center gap-2 mb-8">
                        <BarChart4 size={20} className="text-purple-600 dark:text-purple-400" />
                        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Gantt Visualization Pipe</h3>
                    </div>

                    {!results ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4">
                            <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                                <BarChart4 size={24} />
                            </div>
                            <p className="text-sm font-medium">Define process parameters and optimize to view timeline</p>
                        </div>
                    ) : (
                        <div className="flex-1 space-y-8 animate-in fade-in duration-500">
                            <div className="relative pt-10">
                                {/* Time markers */}
                                <div className="absolute top-0 left-0 w-full flex justify-between text-[10px] text-slate-400 px-4 border-b border-slate-200 dark:border-slate-800 pb-2 font-bold">
                                    {Array.from({ length: 6 }).map((_, i) => (
                                        <span key={i}>{Math.round((totalTime / 5) * i)}s</span>
                                    ))}
                                </div>

                                <div className="space-y-4 mt-6">
                                    <AnimatePresence mode="popLayout">
                                        {ganttData.map((task, idx) => (
                                            <motion.div
                                                key={task.id}
                                                layout
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center gap-4"
                                            >
                                                <div className="w-16 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">PROC #{task.id}</div>
                                                <div className="flex-1 h-10 bg-slate-100 dark:bg-slate-800/30 rounded-xl overflow-hidden relative border border-slate-200 dark:border-slate-700/30">
                                                    <motion.div
                                                        layoutId={`gantt-bar-${task.id}`}
                                                        className="absolute h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-lg shadow-lg shadow-blue-500/20 flex items-center px-4"
                                                        initial={{ width: 0 }}
                                                        animate={{
                                                            left: `${(task.start / totalTime) * 100}%`,
                                                            width: `${(task.execution_time / totalTime) * 100}%`
                                                        }}
                                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                                    >
                                                        <span className="text-[10px] font-bold text-white whitespace-nowrap overflow-hidden text-ellipsis">
                                                            T: {task.execution_time}s
                                                        </span>
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>

                                <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
                                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-5 tracking-widest">Optimized Execution Pipeline</h4>
                                    <div className="flex flex-wrap items-center gap-4 pl-2">
                                        {results.execution_order.map((id, idx) => (
                                            <React.Fragment key={id}>
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.5 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400 shadow-sm"
                                                >
                                                    {id}
                                                </motion.div>
                                                {idx < results.execution_order.length - 1 && (
                                                    <div className="w-6 h-px bg-slate-300 dark:bg-slate-700" />
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </MotionCard>
            </div>
        </div>
    );
};

export default Scheduling;
