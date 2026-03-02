import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const StatsCard = ({ title, value, icon: Icon, trend, color = 'blue' }) => (
    <div className="glass-card p-6 border border-slate-300/10 dark:border-slate-800/50 hover:border-blue-500/30 transition-all group overflow-hidden relative">
        <div className="flex justify-between items-start mb-4 relative z-10">
            <div className={`p-3 rounded-xl transition-all ${color === 'blue' ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600/20' :
                    color === 'emerald' ? 'bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600/20' :
                        color === 'violet' ? 'bg-violet-600/10 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600/20' :
                            'bg-amber-600/10 text-amber-600 dark:text-amber-400 group-hover:bg-amber-600/20'
                }`}>
                <Icon size={20} />
            </div>
            {trend && (
                <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300/50 dark:border-slate-700/50">
                    {trend}
                </span>
            )}
        </div>
        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium relative z-10">{title}</h3>
        <div className="text-2xl font-bold mt-1 tracking-tight text-slate-900 dark:text-slate-100 relative z-10">{value}</div>

        {/* Subtle Decorative Background Element */}
        <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-5 blur-2xl ${color === 'blue' ? 'bg-blue-600' :
                color === 'emerald' ? 'bg-emerald-600' :
                    color === 'violet' ? 'bg-violet-600' :
                        'bg-amber-600'
            }`} />
    </div>
);

export const Card = ({ children, className }) => (
    <div className={cn("glass-card p-6 overflow-hidden", className)}>
        {children}
    </div>
);

export const MotionCard = ({ children, className, ...props }) => (
    <motion.div
        className={cn("glass-card p-6 overflow-hidden", className)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        {...props}
    >
        {children}
    </motion.div>
);

export const Button = ({ children, onClick, variant = 'primary', className, ...props }) => {
    const variants = {
        primary: 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20',
        secondary: 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300/50 dark:border-slate-700/50',
        outline: 'bg-transparent border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 text-slate-600 dark:text-slate-300',
        ghost: 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
    };

    return (
        <button
            onClick={onClick}
            className={cn(
                "px-4 py-2 rounded-xl font-medium transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
