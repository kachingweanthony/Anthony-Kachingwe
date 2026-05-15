import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface MetricCardProps {
  title: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'emerald' | 'amber' | 'blue' | 'rose';
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subValue,
  icon: Icon,
  trend,
  color = 'blue',
  className
}) => {
  const colorMap = {
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500',
    amber: 'bg-amber-500/10 border-amber-500/20 text-amber-500',
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-500',
    rose: 'bg-rose-500/10 border-rose-500/20 text-rose-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-sm flex items-start justify-between",
        className
      )}
    >
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-white font-mono">{value}</h3>
        {subValue && <p className="text-xs text-slate-400 mt-1">{subValue}</p>}
      </div>
      <div className={cn("p-2 rounded-lg border", colorMap[color])}>
        <Icon className="w-5 h-5" />
      </div>
    </motion.div>
  );
};
