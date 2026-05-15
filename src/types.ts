export interface TrafficSensor {
  id: string;
  location: { lat: number; lng: number };
  status: 'optimal' | 'congested' | 'warning';
  currentFlow: number; // vehicles per minute
  averageSpeed: number; // km/h
  lastUpdated: string;
}

export interface PredictionResult {
  sensorId: string;
  predictedCongestion: number; // 0-100 percentage
  recommendation: string;
  timestamp: string;
}

export interface AutonomousFleet {
  id: string;
  type: 'shuttle' | 'bus' | 'drone';
  status: 'active' | 'maintenance' | 'charging';
  location: { lat: number; lng: number };
  destination: { lat: number; lng: number };
  occupancy: number; // percentage
}

export interface RecommendedPath {
  id: string;
  points: { lat: number; lng: number }[];
  status: 'recommended' | 'clear';
}
