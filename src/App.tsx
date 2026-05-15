import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Map as MapIcon, 
  BarChart3, 
  Navigation, 
  Car, 
  Settings, 
  Bell, 
  ShieldCheck, 
  Search,
  Cloud,
  Cpu,
  AlertTriangle
} from 'lucide-react';
import { MapContainer } from './components/MapContainer';
import { MetricCard } from './components/MetricCard';
import { SensorPanel } from './components/SensorPanel';
import { PredictiveAnalytics } from './components/PredictiveAnalytics';
import { CongestionChart } from './components/CongestionChart';
import { FleetMonitor } from './components/FleetMonitor';
import { TrafficSensor, AutonomousFleet, RecommendedPath } from './types';
import { cn } from './lib/utils';

// Initial Mock Data (Lusaka, Zambia)
const INITIAL_SENSORS: TrafficSensor[] = [
  { id: '1', location: { lat: -15.3875, lng: 28.3228 }, status: 'optimal', currentFlow: 12, averageSpeed: 45, lastUpdated: new Date().toISOString() },
  { id: '2', location: { lat: -15.4050, lng: 28.3450 }, status: 'warning', currentFlow: 45, averageSpeed: 25, lastUpdated: new Date().toISOString() },
  { id: '3', location: { lat: -15.3650, lng: 28.3050 }, status: 'congested', currentFlow: 88, averageSpeed: 8, lastUpdated: new Date().toISOString() },
  { id: '4', location: { lat: -15.4200, lng: 28.2800 }, status: 'optimal', currentFlow: 18, averageSpeed: 42, lastUpdated: new Date().toISOString() },
  { id: '5', location: { lat: -15.3400, lng: 28.3500 }, status: 'optimal', currentFlow: 5, averageSpeed: 48, lastUpdated: new Date().toISOString() },
  { id: '6', location: { lat: -15.4100, lng: 28.3100 }, status: 'warning', currentFlow: 32, averageSpeed: 30, lastUpdated: new Date().toISOString() },
];

const INITIAL_PATHS: RecommendedPath[] = [
  {
    id: 'path-01',
    points: [
      { lat: -15.3875, lng: 28.3228 },
      { lat: -15.3900, lng: 28.3000 },
      { lat: -15.4000, lng: 28.2900 }
    ],
    status: 'clear'
  },
  {
    id: 'path-02',
    points: [
      { lat: -15.3400, lng: 28.3500 },
      { lat: -15.3500, lng: 28.3600 },
      { lat: -15.3700, lng: 28.3700 }
    ],
    status: 'clear'
  }
];

const INITIAL_FLEET: AutonomousFleet[] = [
  { id: 'vehi-01', type: 'shuttle', status: 'active', location: { lat: -15.3875, lng: 28.3228 }, destination: { lat: -15.4050, lng: 28.3450 }, occupancy: 65 },
  { id: 'vehi-02', type: 'bus', status: 'active', location: { lat: -15.3650, lng: 28.3050 }, destination: { lat: -15.4200, lng: 28.2800 }, occupancy: 40 },
  { id: 'vehi-03', type: 'drone', status: 'active', location: { lat: -15.3400, lng: 28.3500 }, destination: { lat: -15.4100, lng: 28.3100 }, occupancy: 0 },
];

export default function App() {
  const [sensors, setSensors] = useState<TrafficSensor[]>(INITIAL_SENSORS);
  const [fleet, setFleet] = useState<AutonomousFleet[]>(INITIAL_FLEET);
  const [time, setTime] = useState(new Date());

  // Simulate Real-time Data Stream
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setSensors(prev => prev.map(s => ({
        ...s,
        currentFlow: Math.max(0, Math.min(100, s.currentFlow + (Math.random() * 4 - 2))),
        averageSpeed: Math.max(5, Math.min(60, s.averageSpeed + (Math.random() * 2 - 1))),
        status: s.currentFlow > 70 ? 'congested' : s.currentFlow > 40 ? 'warning' : 'optimal'
      })));

      setFleet(prev => prev.map(v => ({
        ...v,
        location: {
          lat: v.location.lat + (Math.random() * 0.001 - 0.0005),
          lng: v.location.lng + (Math.random() * 0.001 - 0.0005),
        }
      })));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-slate-200 flex overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Navigation Sidebar */}
      <nav className="w-16 md:w-20 bg-slate-950 border-r border-slate-900 flex flex-col items-center py-6 gap-8 z-50">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
          <Activity className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex flex-col gap-4 flex-grow">
          {[MapIcon, BarChart3, Navigation, Car, Settings].map((Icon, i) => (
            <button 
              key={i} 
              className={cn(
                "p-3 rounded-xl transition-all hover:bg-slate-900 group relative",
                i === 0 ? "bg-slate-900 text-blue-500" : "text-slate-600"
              )}
            >
              <Icon className="w-6 h-6" />
              <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-slate-700">
                {Icon.name}
              </div>
            </button>
          ))}
        </div>

        <button className="p-3 text-slate-600 hover:text-slate-400 transition-colors">
          <Bell className="w-6 h-6" />
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col h-screen overflow-hidden">
        {/* Header bar */}
        <header className="h-16 border-b border-slate-900 bg-slate-950/50 backdrop-blur-xl flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              <span className="text-blue-500 underline decoration-2 underline-offset-4">URBAN</span>FLOW
              <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800 ml-2">V4.2.1-AI</span>
            </h1>
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-900/50 rounded-lg border border-slate-800 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-slate-400 font-medium">Grid Security Active</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-right">
              <div className="hidden sm:block">
                <p className="text-[10px] text-slate-500 font-mono tracking-tighter uppercase leading-none">Global Server Time</p>
                <p className="text-sm font-mono text-white leading-tight">{time.toLocaleTimeString([], { hour12: false })}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden ring-2 ring-slate-900 shadow-xl">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Admin`} alt="User" />
              </div>
            </div>
            
            <button className="lg:hidden p-2 text-slate-400">
              <Search className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="flex-grow p-4 md:p-6 grid grid-cols-12 grid-rows-[auto_1fr_auto] gap-4 md:gap-6 overflow-hidden">
          
          {/* Top Row: Quick Metrics */}
          <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <MetricCard 
              title="Global Flow Rate" 
              value={`${Math.round(sensors.reduce((acc, s) => acc + s.currentFlow, 0) / sensors.length)}`} 
              subValue="Vehicles / Minute"
              icon={Activity}
              color="emerald"
            />
            <MetricCard 
              title="Autonomous Active" 
              value={`${fleet.filter(v => v.status === 'active').length}`} 
              subValue="Current Fleet Engagement"
              icon={Navigation}
              color="blue"
            />
            <MetricCard 
              title="Cloud Instance" 
              value="8.2ms" 
              subValue="Processing Latency"
              icon={Cloud}
              color="blue"
            />
            <MetricCard 
              title="Node Status" 
              value={`${sensors.filter(s => s.status === 'congested').length}`} 
              subValue="Active Grid Alarms"
              icon={AlertTriangle}
              color="rose"
            />
          </div>

          {/* Middle Row: Main Monitoring & IoT Panel */}
          <div className="col-span-12 xl:col-span-6 h-full min-h-[450px]">
            <MapContainer sensors={sensors} fleet={fleet} paths={INITIAL_PATHS} />
          </div>

          <div className="col-span-12 md:col-span-6 xl:col-span-3 h-full overflow-hidden flex flex-col gap-4 md:gap-6">
             <div className="flex-grow">
                <SensorPanel sensors={sensors} />
             </div>
             <div className="h-[200px]">
                <FleetMonitor fleet={fleet} />
             </div>
          </div>

          <div className="col-span-12 md:col-span-6 xl:col-span-3 h-full overflow-hidden flex flex-col gap-4 md:gap-6">
             <div className="flex-grow">
                <CongestionChart sensors={sensors} />
             </div>
             <div className="h-[200px]">
                <PredictiveAnalytics sensors={sensors} />
             </div>
          </div>

          {/* Bottom Row - Status Strip */}
          <div className="col-span-12 bg-slate-950 border border-slate-900 rounded-xl px-4 py-2 flex items-center justify-between text-[10px] font-mono tracking-widest text-slate-500 overflow-hidden">
             <div className="flex items-center gap-6">
                <span className="flex items-center gap-1.5"><Cpu className="w-3 h-3 text-emerald-500" /> KERNEL: ACTIVE</span>
                <span className="hidden sm:flex items-center gap-1.5 text-blue-500"><Navigation className="w-3 h-3" /> RT-MAP: CONNECTED</span>
                <span className="hidden xl:flex items-center gap-1.5"><Car className="w-3 h-3" /> FLEET_PROTOCOL: OC-ENCRYPTED</span>
             </div>
             <div className="hidden sm:block">
                NODE_SIGNAL: <span className="text-white">STABLE (142ms)</span>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
