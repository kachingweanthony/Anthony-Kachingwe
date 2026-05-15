import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { TrafficSensor } from '../types';

interface CongestionChartProps {
  sensors: TrafficSensor[];
}

export const CongestionChart: React.FC<CongestionChartProps> = ({ sensors }) => {
  // Generate historical-like data frame from sensors
  const data = sensors.map((s, i) => ({
    name: `Node ${s.id}`,
    flow: s.currentFlow,
    speed: s.averageSpeed,
  }));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 h-full flex flex-col">
      <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2 uppercase tracking-tight">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        CONGESTION FLOW ANALYTICS
      </h3>
      
      <div className="flex-grow min-h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid #1e293b', 
                borderRadius: '8px',
                fontSize: '10px'
              }}
              itemStyle={{ color: '#3b82f6' }}
            />
            <Area 
              type="monotone" 
              dataKey="flow" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorFlow)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-slate-500">
        <div className="flex items-center gap-1">
          <div className="w-2 h-0.5 bg-blue-500" />
          <span>Vehicle Density</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-0.5 bg-slate-700" />
          <span>Grid Interval</span>
        </div>
      </div>
    </div>
  );
};
