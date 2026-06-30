import { useState } from 'react';
import { MapPin, Filter, AlertCircle, Calendar, Sparkles, Navigation, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Report } from '../types';

interface LocalityMapProps {
  reports: Report[];
  onSelectReportOnMap?: (reportId: string) => void;
}

export default function LocalityMap({ reports, onSelectReportOnMap }: LocalityMapProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activePin, setActivePin] = useState<Report | null>(null);

  // Filter reports
  const filteredReports = reports.filter((r) => {
    if (selectedFilter === 'All') return true;
    return r.category === selectedFilter;
  });

  const categories = ['All', 'Water Leakage', 'Broken Taps', 'Water Logging', 'Blocked Drains'];

  return (
    <section id="map-section" className="py-16 bg-white border-t border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-[11px] font-bold uppercase tracking-wider mb-3">
              <Navigation className="w-3.5 h-3.5 text-sky-500 animate-spin-slow" />
              <span>Interactive Locality Map</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
              Greenwood Society & Sector 4 Asset Map
            </h2>
            <p className="text-sm text-slate-500 font-sans max-w-xl">
              Locate active municipal defects, pipeline repairs, and resolved complaints in real time. Click any pin to inspect the on-site AI scan and details.
            </p>
          </div>

          {/* Filtering */}
          <div className="lg:col-span-5 flex flex-wrap gap-2 justify-start lg:justify-end" id="map-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedFilter(cat);
                  setActivePin(null);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  selectedFilter === cat
                    ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Map Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Map canvas (Col span 8) */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200/80 rounded-2xl relative h-[450px] overflow-hidden shadow-inner flex items-center justify-center" id="map-canvas-container">
            
            {/* Neighborhood Blueprint Backdrop */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-400" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Custom stylized roads and buildings */}
            <div className="absolute inset-0 pointer-events-none p-6 select-none opacity-30 text-slate-400 text-[10px] font-bold font-mono">
              {/* Greenwood Parkway */}
              <div className="absolute top-[40%] left-0 w-full h-10 border-y-2 border-dashed border-slate-300 bg-slate-200/40 flex items-center justify-center">
                <span>GREENWOOD PARKWAY</span>
              </div>
              {/* Lakeview Cross */}
              <div className="absolute top-0 left-[55%] w-12 h-full border-x-2 border-dashed border-slate-300 bg-slate-200/40 flex flex-col justify-center items-center">
                <span className="rotate-90 origin-center whitespace-nowrap">LAKEVIEW CROSS ROAD</span>
              </div>

              {/* Sectors and buildings */}
              <div className="absolute top-10 left-10 p-4 border border-slate-300 rounded bg-slate-100/60 font-semibold uppercase">Sector 4 Clubhouse</div>
              <div className="absolute bottom-10 left-10 p-4 border border-slate-300 rounded bg-slate-100/60 font-semibold uppercase">Greenwood Residency Block A</div>
              <div className="absolute top-10 right-10 p-4 border border-slate-300 rounded bg-slate-100/60 font-semibold uppercase">Sector 2 - Children Park</div>
              <div className="absolute bottom-12 right-12 p-4 border border-slate-300 rounded bg-slate-100/60 font-semibold uppercase">Block B - Market Square</div>
            </div>

            {/* Active Pins Placement */}
            <div className="absolute inset-0">
              {filteredReports.map((report) => {
                const isActive = activePin?.id === report.id;
                
                // Color matches severity
                const markerColor = 
                  report.status === 'Resolved'
                    ? 'bg-emerald-500 ring-emerald-200'
                    : report.severity === 'Critical'
                    ? 'bg-rose-500 ring-rose-200'
                    : report.severity === 'High'
                    ? 'bg-amber-500 ring-amber-200'
                    : 'bg-sky-500 ring-sky-200';

                return (
                  <button
                    key={report.id}
                    onClick={() => setActivePin(report)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-125 z-20 group"
                    style={{ left: `${report.latitude}%`, top: `${report.longitude}%` }}
                    id={`map-pin-${report.id}`}
                  >
                    <div className="relative">
                      {/* Radiating Ripple */}
                      {report.status !== 'Resolved' && (
                        <div className={`absolute -inset-2.5 rounded-full ${markerColor} opacity-40 animate-ping`} />
                      )}
                      
                      {/* Core Pin */}
                      <div className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center shadow-md ${markerColor} text-white transition-all duration-300`}>
                        <MapPin className="w-3.5 h-3.5 fill-white/20" />
                      </div>
                      
                      {/* Quick Label on Hover */}
                      <span className="absolute left-1/2 -translate-x-1/2 top-7 scale-0 group-hover:scale-100 bg-slate-900 text-white text-[9px] font-bold px-2 py-0.5 rounded whitespace-nowrap shadow-md transition-all duration-200 uppercase z-30 font-mono">
                        {report.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compass / Map legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-200/80 shadow-xs text-[10px] space-y-1.5 font-sans" id="map-legend">
              <span className="font-bold text-slate-800 block uppercase tracking-wider font-mono">Priority Legend</span>
              <div className="flex flex-col gap-1 text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span>Critical / High Severity</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>Medium Severity</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                  <span>Low / Reported</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>Resolved Cases</span>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive Inspection sidebar (Col span 4) */}
          <div className="lg:col-span-4" id="map-sidebar">
            <AnimatePresence mode="wait">
              {activePin ? (
                <motion.div
                  key={activePin.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 h-full flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-4">
                    {/* Media Header */}
                    <div className="relative h-32 rounded-lg overflow-hidden bg-slate-200 border border-slate-200 shadow-inner">
                      <img 
                        src={activePin.imageUrl} 
                        alt={activePin.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent text-white p-3 flex flex-col justify-end">
                        <span className="text-[9px] font-bold text-sky-300 uppercase tracking-wider font-mono">
                          {activePin.category}
                        </span>
                        <h3 className="text-xs font-bold leading-snug truncate mt-0.5">{activePin.title}</h3>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="space-y-2.5 font-sans text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Location Details</span>
                        <p className="font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                          {activePin.location}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">Status</span>
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mt-1 ${
                            activePin.status === 'Resolved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : activePin.status === 'Verified'
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}>
                            {activePin.status}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">AI Urgency</span>
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mt-1 ${
                            activePin.severity === 'Critical' || activePin.severity === 'High'
                              ? 'bg-rose-100 text-rose-800'
                              : activePin.severity === 'Medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-800'
                          }`}>
                            {activePin.severity}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider font-mono">AI Recommendation</span>
                        <p className="text-slate-600 bg-white border border-slate-200/60 p-2.5 rounded-lg text-[11px] leading-relaxed mt-1">
                          {activePin.aiRecommendation}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                    <button
                      onClick={() => {
                        if (onSelectReportOnMap) onSelectReportOnMap(activePin.id);
                        
                        // Scroll to feed
                        const feed = document.getElementById('community');
                        if (feed) {
                          feed.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 transition-colors"
                    >
                      View Full Details & Action Workflow →
                    </button>
                    <button 
                      onClick={() => setActivePin(null)}
                      className="text-slate-400 hover:text-slate-600 text-xs font-semibold"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 h-full flex flex-col items-center justify-center text-center">
                  <Layers className="w-10 h-10 text-slate-400 mb-3 animate-pulse" />
                  <p className="text-xs font-bold text-slate-700">No Pin Selected</p>
                  <p className="text-[10px] text-slate-400 max-w-[200px] mt-1">
                    Click any active colored node on the map to inspect on-site defect logs.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
