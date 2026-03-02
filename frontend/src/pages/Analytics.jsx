import React, { useState, useEffect } from 'react';
import { MotionCard } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { metricsApi } from '../services/api';
import { BarChart3, PieChart as PieChartIcon, History, Server } from 'lucide-react';

const Analytics = () => {
    const [stats, setStats] = useState(null);
    const [comparison, setComparison] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, compRes] = await Promise.all([
                    metricsApi.getStats(),
                    metricsApi.getComparison()
                ]);
                setStats(statsRes.data);
                setComparison(compRes.data);
            } catch (error) {
                console.error("Analytics fetch error:", error);
            }
        };
        fetchData();
    }, []);

    const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

    const pieData = comparison.map(c => ({
        name: c.name,
        value: stats?.recent_operations?.filter(op => op.algorithm === c.name.toLowerCase()).length || 1
    }));

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MotionCard transition={{ delay: 0.1 }}>
                    <div className="flex items-center gap-2 mb-6">
                        <BarChart3 size={20} className="text-blue-500" />
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Algorithm Performance Index</h3>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={comparison}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" dark:stroke="#1e293b" horizontal={true} vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-ui)', borderRadius: '12px', color: 'var(--text-main)' }}
                                />
                                <Bar dataKey="avg_time" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                                    {comparison.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </MotionCard>

                <MotionCard transition={{ delay: 0.2 }}>
                    <div className="flex items-center gap-2 mb-6">
                        <PieChartIcon size={20} className="text-purple-500" />
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Usage Distribution</h3>
                    </div>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData.length > 0 ? pieData : [{ name: 'Idle', value: 1 }]}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={90}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {(pieData.length > 0 ? pieData : [{ name: 'Idle', value: 1 }]).map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-ui)', borderRadius: '12px', color: 'var(--text-main)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </MotionCard>
            </div>

            <MotionCard transition={{ delay: 0.3 }}>
                <div className="flex items-center gap-2 mb-6">
                    <History size={20} className="text-amber-500" />
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Global Execution Logs</h3>
                </div>
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="text-slate-500 border-b border-slate-200 dark:border-slate-800">
                                <th className="pb-4 px-4 font-bold uppercase tracking-wider text-[10px]">Timestamp</th>
                                <th className="pb-4 px-4 font-bold uppercase tracking-wider text-[10px]">Algorithm</th>
                                <th className="pb-4 px-4 font-bold uppercase tracking-wider text-[10px]">Status</th>
                                <th className="pb-4 px-4 font-bold uppercase tracking-wider text-[10px]">Time (ms)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {stats?.recent_operations?.length > 0 ? (
                                stats.recent_operations.map((log, i) => (
                                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                                        <td className="py-4 px-4 text-slate-500 dark:text-slate-400 font-mono text-xs">
                                            {new Date(log.timestamp * 1000).toLocaleString()}
                                        </td>
                                        <td className="py-4 px-4 font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tighter">
                                            {log.algorithm}
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold border border-emerald-500/20">
                                                SUCCESS
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-slate-600 dark:text-slate-400 font-bold">
                                            {log.execution_time_ms.toFixed(3)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="py-12 text-center text-slate-500 italic">No execution data recorded yet</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </MotionCard>
        </div>
    );
};

export default Analytics;
