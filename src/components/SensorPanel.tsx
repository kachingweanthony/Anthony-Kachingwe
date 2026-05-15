import React from 'react';
import { motion } from 'motion/react';
import { TrafficSensor } from '../types';
import { Activity, Signal } from 'lucide-react';
import { cn } from '../lib/utils';

interface SensorPanelProps {
  sensors: TrafficSensor[];
}

export const SensorPanel: React.FC<SensorPanelProps> = ({ sensors }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Signal className="w-4 h-4 text-emerald-500" />
          IoT SENSOR NETWORK
        </h3>
        <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 font-mono">
          LIVE
        </span>
      </div>

      <div className="space-y-2 overflow-y-auto flex-grow pr-1 custom-scrollbar">
        {sensors.map((sensor, idx) => (
          <motion.div
            key={sensor.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-3 bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-between hover:border-slate-600 transition-colors cursor-pointer group"
          >
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">NODE_{sensor.id.slice(0, 4)}</span>
              <span className="text-xs font-semibold text-slate-200">Intersection {idx + 1}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[10px] text-slate-500">FLOW</p>
                <p className="text-xs font-mono font-bold text-white">{sensor.currentFlow} <span className="opacity-50">V/M</span></p>
              </div>
              <Activity className={cn(
                "w-4 h-4",
                sensor.status === 'optimal' ? 'text-emerald-500' : 
                sensor.status === 'warning' ? 'text-amber-500' : 'text-rose-500'
              )} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
