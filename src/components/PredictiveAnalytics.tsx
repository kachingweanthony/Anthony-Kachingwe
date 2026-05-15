import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Sparkles, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { getGeminiAnalytics } from '../services/geminiService';
import { TrafficSensor } from '../types';

interface PredictiveAnalyticsProps {
  sensors: TrafficSensor[];
}

export const PredictiveAnalytics: React.FC<PredictiveAnalyticsProps> = ({ sensors }) => {
  const [insights, setInsights] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    setLoading(true);
    const result = await getGeminiAnalytics(sensors);
    setInsights(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchInsights();
  }, [sensors.length]); // Refresh on major data changes

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Brain className="w-4 h-4 text-blue-500" />
          AI PREDICTIVE ANALYTICS
        </h3>
        <button 
          onClick={fetchInsights}
          disabled={loading}
          className="text-[10px] text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 disabled:opacity-50"
        >
          <Sparkles className="w-3 h-3" />
          REFRESH
        </button>
      </div>

      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-40 space-y-3"
            >
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-slate-500 font-mono italic animate-pulse">Processing IoT stream...</p>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {insights ? (
                <div className="space-y-4">
                  <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{insights.split('Recommendation:')[0].replace('Status:', '').trim()}"
                    </p>
                  </div>
                  
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-3 h-3 text-blue-400" />
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Optimization Strategy</span>
                    </div>
                    <p className="text-xs text-blue-100/90 font-medium leading-relaxed">
                      {insights.split('Recommendation:')[1]?.split('Clear Segment:')[0] || "Maintaining current routing strategy."}
                    </p>
                  </div>

                  {insights.includes('Clear Segment:') && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Clear Road Prediction</span>
                      </div>
                      <p className="text-xs text-emerald-100/90 font-medium leading-relaxed">
                        {insights.split('Clear Segment:')[1] || "All major arteries flowing optimally."}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-slate-500">
                  <Brain className="w-8 h-8 opacity-20 mb-2" />
                  <p className="text-xs">Awaiting data initialization...</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800/50 space-y-2">
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-slate-500 uppercase">System Confidence</span>
          <span className="text-emerald-500 font-bold">98.4%</span>
        </div>
        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '98.4%' }}
            className="h-full bg-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};
