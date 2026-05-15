import React from 'react';
import { motion } from 'motion/react';
import { AutonomousFleet } from '../types';
import { Car, Zap, Battery, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';

interface FleetMonitorProps {
  fleet: AutonomousFleet[];
}

export const FleetMonitor: React.FC<FleetMonitorProps> = ({ fleet }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Zap className="w-4 h-4 text-blue-500" />
          AUTONOMOUS FLEET
        </h3>
        <span className="text-[10px] text-slate-500 font-mono tracking-tighter">
          {fleet.length} UNITS ONLINE
        </span>
      </div>

      <div className="space-y-3 overflow-y-auto flex-grow pr-1 custom-scrollbar">
        {fleet.map((vehicle) => (
          <div 
            key={vehicle.id}
            className="p-3 bg-slate-950/50 border border-slate-800 rounded-lg group hover:border-blue-500/30 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-500/10 rounded-md">
                  <Car className="w-3.5 h-3.5 text-blue-400" />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-tight">{vehicle.id}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Battery className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] text-emerald-500 font-mono">84%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-slate-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5" />
                <span>LAT: {vehicle.location.lat.toFixed(4)}</span>
              </div>
              <div className="flex items-center justify-end">
                <span>OCC: {vehicle.occupancy}%</span>
              </div>
            </div>

            <div className="mt-2 w-full h-1 bg-slate-900 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${vehicle.occupancy}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
