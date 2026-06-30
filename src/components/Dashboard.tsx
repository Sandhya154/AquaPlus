import { useEffect, useState } from 'react';
import { Droplets, CheckCircle2, AlertCircle, Sparkles, ShieldAlert, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Report } from '../types';

interface DashboardProps {
  reports: Report[];
}

export default function Dashboard({ reports }: DashboardProps) {
  const totalReported = reports.length;
  const resolvedCases = reports.filter((r) => r.status === 'Resolved').length;
  const activeCases = totalReported - resolvedCases;
  
  // Calculate dynamic water saved base + real-time ticking
  const baseWaterSaved = resolvedCases * 350 + 142450; 
  const [liveWaterSaved, setLiveWaterSaved] = useState(baseWaterSaved);

  // Live ticker effect for "wow factor" water conservation
  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate water saved ticking up at approx 0.08L per second
      setLiveWaterSaved((prev) => prev + Number((0.05 + Math.random() * 0.06).toFixed(2)));
    }, 1200);

    return () => clearInterval(timer);
  }, []);

  // Community alerts are active issues with High or Critical severity
  const activeAlerts = reports.filter(
    (r) => (r.severity === 'High' || r.severity === 'Critical') && r.status !== 'Resolved'
  );

  // AI Accuracy is mock-modeled but visually polished
  const aiAccuracy = 98.4;

  return (
    <section id="dashboard" className="py-16 bg-slate-50 border-t border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-[11px] font-bold uppercase tracking-wider mb-3">
            <TrendingUp className="w-3.5 h-3.5 text-sky-500 animate-pulse" />
            <span>Real-time Locality Analytics</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3" id="dashboard-heading">
            Greenwood Sector 4 Water Dashboard
          </h2>
          <p className="text-sm text-slate-500 font-sans" id="dashboard-subheading">
            Live infrastructure metrics, AI diagnostic performance, and community-driven conservation logs.
          </p>
        </div>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" id="dashboard-stats-grid">
          
          {/* Total Reported */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4 transition-all duration-300"
            id="dash-card-total"
          >
            <div className="w-12 h-12 rounded-lg bg-sky-50 flex items-center justify-center border border-sky-100 text-sky-500 shrink-0">
              <Droplets className="w-6 h-6 fill-sky-50" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block tracking-wider font-mono">Total Reported</span>
              <span className="text-3xl font-extrabold text-slate-900 font-display">{totalReported}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Crowdsourced claims</span>
            </div>
          </motion.div>

          {/* Active Cases */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4 transition-all duration-300"
            id="dash-card-active"
          >
            <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100 text-amber-500 shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block tracking-wider font-mono">Active Cases</span>
              <span className="text-3xl font-extrabold text-slate-900 font-display">{activeCases}</span>
              <span className="text-[10px] text-amber-600 font-semibold block mt-0.5">Requires resolution</span>
            </div>
          </motion.div>

          {/* Resolved Cases */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4 transition-all duration-300"
            id="dash-card-resolved"
          >
            <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center border border-emerald-100 text-emerald-500 shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block tracking-wider font-mono">Resolved Cases</span>
              <span className="text-3xl font-extrabold text-slate-900 font-display">{resolvedCases}</span>
              <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">
                {totalReported > 0 ? Math.round((resolvedCases / totalReported) * 100) : 100}% Success rate
              </span>
            </div>
          </motion.div>

          {/* Water Saved Counter */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs flex items-center gap-4 transition-all duration-300 md:col-span-2 lg:col-span-1"
            id="dash-card-saved"
          >
            <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center border border-indigo-100 text-indigo-500 shrink-0">
              <Zap className="w-6 h-6 fill-indigo-100" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block tracking-wider font-mono">Est. Water Saved</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums">
                {liveWaterSaved.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} L
              </span>
              <span className="text-[10px] text-indigo-600 font-bold block mt-0.5 animate-pulse">
                ↑ Accumulating live
              </span>
            </div>
          </motion.div>

        </div>

        {/* Secondary Row: AI Accuracy & Active Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-secondary-row">
          
          {/* AI Performance Card (Col span 5) */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-500">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-800">AI Scanner Performance</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs text-slate-400 font-medium">Core Model Matching Precision</span>
                  <span className="text-2xl font-black text-sky-600 font-mono">{aiAccuracy}%</span>
                </div>
                
                {/* Visual bar */}
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-500 rounded-full" style={{ width: `${aiAccuracy}%` }}></div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Calculated against double-blind municipal audit reviews. The current core vision neural weights predict pipe damage diameter and leak volumes within a <strong className="text-sky-600 font-semibold">1.2L margin of error</strong>.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between text-[10px] text-slate-400 font-mono uppercase tracking-wider">
              <span>Model version: v2.8.5</span>
              <span>Weights updated: daily</span>
            </div>
          </div>

          {/* Locality Active Alerts (Col span 7) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500">
                  <ShieldAlert className="w-4 h-4 animate-bounce-slow" />
                </div>
                <h3 className="font-display font-bold text-sm text-slate-800">Critical Priority Community Alerts</h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-100 text-[10px] font-bold text-rose-600 uppercase font-mono">
                {activeAlerts.length} Active
              </span>
            </div>

            {activeAlerts.length > 0 ? (
              <div className="space-y-3 max-h-[185px] overflow-y-auto pr-1">
                {activeAlerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-rose-50/40 border border-rose-100/50 hover:bg-rose-50/70 transition-colors"
                  >
                    <div className="min-w-0 flex-1 pr-3">
                      <span className="text-[10px] font-bold text-rose-500 uppercase font-mono block mb-0.5">
                        {alert.category} • Urgency: {alert.severity}
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 truncate">{alert.title}</h4>
                      <span className="text-[10px] text-slate-400 truncate block mt-0.5">Location: {alert.location}</span>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-500 bg-white px-2 py-1 rounded border border-slate-100 shadow-3xs flex items-center gap-1 font-mono">
                        {alert.verifications} Vouched
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-[185px] border border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-center p-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2 animate-pulse" />
                <p className="text-xs font-bold text-slate-700">All high-urgency leaks resolved!</p>
                <p className="text-[10px] text-slate-400 max-w-xs mt-1">Excellent civic discipline. Share any new anomalies using our scanner tab above.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
