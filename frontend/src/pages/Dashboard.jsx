import React, { useState, useEffect } from 'react';
import { StatsCard, MotionCard } from '../components/ui';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, BarChart, Bar, Cell
} from 'recharts';
import { Zap, Activity, ShieldCheck, Cpu, LayoutDashboard, TrendingUp, AlertTriangle } from 'lucide-react';
import { metricsApi } from '../services/api';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [comparison, setComparison] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMetrics = async () => {
            try {
                const [statsRes, compRes] = await Promise.all([
                    metricsApi.getStats(),
                    metricsApi.getComparison()
                ]);
                setStats(statsRes.data);
                setComparison(compRes.data);
            } catch (error) {
                console.error("Failed to fetch metrics:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMetrics();
        const interval = setInterval(fetchMetrics, 5000); // Poll every 5s
        return () => clearInterval(interval);
    }, []);

    const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
                        Operational Overview
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium">Real-time warehouse optimization metrics and system status.</p>
                </div>
                <div className="flex gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-600 dark:text-green-400 text-xs font-bold">
                        <ShieldCheck size={14} /> SYSTEM: NOMINAL
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-600 dark:text-blue-400 text-xs font-bold">
                        <Cpu size={14} /> {stats?.total_operations || 0} OPS PROCESSED
                    </div>
                </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <StatsCard
                        title="Pathfinding Ops"
                        value={stats?.aggregates?.pathfinding?.count || '0'}
                        icon={TrendingUp}
                        trend="Live"
                        color="blue"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <StatsCard
                        title="Avg. Latency"
                        value={`${stats?.aggregates?.pathfinding?.avg_time?.toFixed(2) || '0.00'}ms`}
                        icon={Zap}
                        trend="Sub-ms"
                        color="emerald"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <StatsCard
                        title="Scheduler Ops"
                        value={stats?.aggregates?.scheduling?.count || '0'}
                        icon={Activity}
                        trend="Queue"
                        color="violet"
                    />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <StatsCard
                        title="System Uptime"
                        value="99.9%"
                        icon={ShieldCheck}
                        trend="Stable"
                        color="amber"
                    />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Throughput Chart */}
                <MotionCard className="lg:col-span-2 flex flex-col h-[400px]" transition={{ delay: 0.5 }}>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <LayoutDashboard size={20} className="text-blue-500 dark:text-blue-400" />
                            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Historical Activity</h3>
                        </div>
                        <div className="text-[10px] text-slate-500 font-bold uppercase">Auto-refreshing every 5s</div>
                    </div>
                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats?.recent_operations?.map(op => ({
                                time: new Date(op.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                                latency: op.execution_time_ms
                            })) || []}>
                                <defs>
                                    <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" dark:stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-ui)', borderRadius: '12px', color: 'var(--text-main)' }}
                                    itemStyle={{ color: 'var(--text-main)' }}
                                />
                                <Area type="monotone" dataKey="latency" name="Latency (ms)" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorLatency)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </MotionCard>

                {/* Algorithm Efficiency Comparison */}
                <MotionCard className="flex flex-col h-[400px]" transition={{ delay: 0.6 }}>
                    <div className="flex items-center gap-2 mb-8">
                        <Cpu size={20} className="text-purple-500 dark:text-purple-400" />
                        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Engine Benchmarks</h3>
                    </div>
                    <div className="h-[250px] w-full">
                        {comparison.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={comparison}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" dark:stroke="#1e293b" vertical={false} />
                                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#f1f5f9', opacity: 0.4 }}
                                        contentStyle={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-ui)', borderRadius: '12px', color: 'var(--text-main)' }}
                                    />
                                    <Bar dataKey="avg_time" name="Avg Latency (ms)" radius={[6, 6, 0, 0]}>
                                        {comparison.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-500 text-sm italic">
                                Run optimization engines to see benchmarks here
                            </div>
                        )}
                    </div>
                    <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50">
                        <p className="text-[10px] text-slate-500 font-bold uppercase mb-2">Live Analysis</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            System is currently processing operations with an aggregated average latency of {stats?.aggregates?.pathfinding?.avg_time?.toFixed(3) || '0.000'}ms.
                        </p>
                    </div>
                </MotionCard>
            </div>
        </div>
    );
};

export default Dashboard;
