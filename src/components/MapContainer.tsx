import React, { useMemo } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';
import { Map as MapIcon } from 'lucide-react';
import { TrafficSensor, AutonomousFleet, RecommendedPath } from '../types';

const API_KEY = 
  process.env.GOOGLE_MAPS_PLATFORM_KEY || 
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY || 
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== 'MY_GOOGLE_MAPS_KEY';

interface MapContainerProps {
  sensors: TrafficSensor[];
  fleet: AutonomousFleet[];
  paths?: RecommendedPath[];
}

const PathLines = ({ paths }: { paths: RecommendedPath[] }) => {
  const map = useMap();
  
  React.useEffect(() => {
    if (!map) return;
    
    const polylines = paths.map(path => {
      const line = new google.maps.Polyline({
        path: path.points,
        geodesic: true,
        strokeColor: '#10b981', // Emerald for clear roads
        strokeOpacity: 0.6,
        strokeWeight: 4,
        map: map
      });
      return line;
    });

    return () => {
      polylines.forEach(p => p.setMap(null));
    };
  }, [map, paths]);

  return null;
};

export const MapContainer: React.FC<MapContainerProps> = ({ sensors, fleet, paths = [] }) => {
  if (!hasValidKey) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-900 text-white p-8 font-sans border-2 border-dashed border-slate-700 rounded-xl">
        <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6">
          <MapIcon className="w-8 h-8 text-blue-500" />
        </div>
        <h2 className="text-2xl font-bold mb-4">Google Maps API Key Required</h2>
        <div className="max-w-md text-center space-y-4 text-slate-400">
           <p>To enable the real-time transportation monitoring map, you need to provide a Google Maps API Key.</p>
           
           <div className="bg-slate-800 p-4 rounded-lg text-left text-sm border border-slate-700">
             <p className="font-bold text-white mb-3 flex items-center gap-2">
               <span className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px]">1</span>
               Get an API Key
             </p>
             <p className="text-xs mb-4 ml-7">
               Go to the <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener" className="text-blue-400 hover:underline">Google Cloud Console</a> to generate a key.
             </p>

             <p className="font-bold text-white mb-3 flex items-center gap-2">
               <span className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px]">2</span>
               Add to AI Studio Secrets
             </p>
             <ul className="list-disc list-outside ml-12 space-y-1 text-xs">
               <li>Open <strong>Settings</strong> (⚙️ icon)</li>
               <li>Navigate to <strong>Secrets</strong></li>
               <li>Add <code>GOOGLE_MAPS_PLATFORM_KEY</code></li>
               <li>Paste your key and press Enter</li>
             </ul>
           </div>
           <p className="text-[10px] italic text-amber-500/80">The UrbanFlow engine will activate automatically once the handshake is complete.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-xl overflow-hidden border border-slate-800 shadow-2xl relative">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={{ lat: -15.3875, lng: 28.3228 }}
          defaultZoom={13}
          mapId="URBAN_FLOW_MAP"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          gestureHandling="greedy"
          disableDefaultUI={false}
          className="w-full h-full"
        >
          <PathLines paths={paths} />
          {sensors.map((sensor) => (
            <AdvancedMarker key={sensor.id} position={sensor.location}>
              <Pin 
                background={
                  sensor.status === 'optimal' ? '#10b981' : 
                  sensor.status === 'warning' ? '#f59e0b' : '#ef4444'
                } 
                glyphColor="#fff" 
                borderColor="#000"
              />
            </AdvancedMarker>
          ))}

          {fleet.map((vehicle) => (
            <AdvancedMarker key={vehicle.id} position={vehicle.location}>
              <div className="bg-blue-500 text-white px-2 py-1 rounded-full text-[10px] font-bold border-2 border-white shadow-lg whitespace-nowrap">
                {vehicle.type.toUpperCase()}-{vehicle.id.slice(-2)}
              </div>
            </AdvancedMarker>
          ))}
        </Map>
        
        {/* Legend Overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-lg border border-slate-700 text-[10px] space-y-2 pointer-events-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-300">Optimal Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-slate-300">Heavy Traffic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-slate-300">Congestive Block</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-md bg-blue-500" />
            <span className="text-slate-300">Autonomous Fleet</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-emerald-500" />
            <span className="text-slate-300">Congestion-Free Road</span>
          </div>
        </div>
      </APIProvider>
    </div>
  );
};
