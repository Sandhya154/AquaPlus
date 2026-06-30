import { useState } from 'react';
import { 
  MapPin, ThumbsUp, Calendar, AlertCircle, Filter, Search, CheckCircle2, 
  RefreshCw, ChevronDown, ChevronUp, ShieldAlert, Sparkles, UserCheck, 
  Wrench, Hammer, Phone, Star, Check, Flame, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Report } from '../types';

interface CommunityFeedProps {
  reports: Report[];
  onUpvote: (id: string) => void;
  onVerify: (id: string) => void;
  onAdvanceTimeline: (id: string) => void;
  selectedReportIdOnMap?: string | null;
  setSelectedReportIdOnMap?: (id: string | null) => void;
}

export default function CommunityFeed({ 
  reports, 
  onUpvote, 
  onVerify, 
  onAdvanceTimeline,
  selectedReportIdOnMap,
  setSelectedReportIdOnMap
}: CommunityFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Auto-expand if selected from Map
  if (selectedReportIdOnMap && expandedId !== selectedReportIdOnMap) {
    setExpandedId(selectedReportIdOnMap);
    if (setSelectedReportIdOnMap) setSelectedReportIdOnMap(null);
  }

  const categories = ['All', 'Water Leakage', 'Broken Taps', 'Water Logging', 'Blocked Drains'];
  const statuses = ['All', 'Reported', 'AI Detected', 'Verified', 'Resolved'];

  const filteredReports = reports.filter((report) => {
    const matchesCategory = selectedCategory === 'All' || report.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || report.status === selectedStatus;
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          report.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const timelineSteps = [
    { label: 'Reported', icon: AlertCircle, desc: 'AI parsed anomaly file' },
    { label: 'Verified', icon: CheckCircle2, desc: 'Locality consensus established' },
    { label: 'Assigned', icon: UserCheck, desc: 'Plumber dispatched' },
    { label: 'In Progress', icon: Wrench, desc: 'On-site engineering repair' },
    { label: 'Resolved', icon: Sparkles, desc: 'Leak secured' }
  ];

  return (
    <section id="community" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6" id="feed-header">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-bold uppercase tracking-wider mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Live Civic Verification Feed</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-3" id="feed-heading">
              Community Issues Directory
            </h2>
            <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed" id="feed-subheading">
              Track real-time resolution pipelines. Confirm active issues to boost AI severity ratings and automatically expedite plumber routing.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80" id="feed-search-container">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by location or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-sky-400 focus:bg-white focus:outline-hidden rounded-xl text-xs sm:text-sm text-slate-700 transition-all font-sans"
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="space-y-4 mb-10" id="feed-filters">
          {/* Categories Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 shrink-0 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Category:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 shrink-0 flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Status:</span>
            </span>
            {statuses.map((stat) => (
              <button
                key={stat}
                onClick={() => setSelectedStatus(stat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  selectedStatus === stat
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/40'
                }`}
              >
                {stat}
              </button>
            ))}
          </div>
        </div>

        {/* Issues List Grid */}
        <AnimatePresence mode="popLayout">
          {filteredReports.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8" 
              id="feed-grid"
            >
              {filteredReports.map((report) => {
                const isExpanded = expandedId === report.id;
                const isTrending = report.upvotes >= 20;

                // Color mapping for Urgency Card
                const cardColor = 
                  report.status === 'Resolved'
                    ? 'border-emerald-200 bg-emerald-50/10'
                    : report.severity === 'Critical'
                    ? 'border-rose-300 bg-rose-50/10'
                    : report.severity === 'High'
                    ? 'border-amber-300 bg-amber-50/10'
                    : 'border-sky-300 bg-sky-50/10';

                const badgeColor = 
                  report.status === 'Resolved'
                    ? 'bg-emerald-500 text-white'
                    : report.severity === 'Critical'
                    ? 'bg-rose-500 text-white'
                    : report.severity === 'High'
                    ? 'bg-amber-500 text-white'
                    : 'bg-sky-500 text-white';

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={report.id}
                    id={`report-card-${report.id}`}
                    className={`bg-white rounded-xl border p-5 sm:p-6 shadow-xs flex flex-col gap-5 hover:shadow-md transition-all duration-300 ${
                      isExpanded ? 'md:col-span-2 border-sky-300 ring-2 ring-sky-50/50' : 'border-slate-200 hover:border-sky-100'
                    }`}
                  >
                    
                    {/* Upper content */}
                    <div className="flex flex-col sm:flex-row gap-5">
                      {/* Left Side: Thumbnail with Status Tag */}
                      <div className="relative w-full sm:w-40 h-40 rounded-lg overflow-hidden bg-slate-50 shrink-0 shadow-3xs">
                        <img 
                          src={report.imageUrl} 
                          alt={report.title} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Status Absolute Tag */}
                        <div className="absolute top-2.5 left-2.5">
                          <span className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider shadow-sm border ${
                            report.status === 'Resolved' 
                              ? 'bg-emerald-500 text-white border-emerald-400' 
                              : report.status === 'Verified'
                              ? 'bg-teal-500 text-white border-teal-400'
                              : report.status === 'AI Detected'
                              ? 'bg-sky-500 text-white border-sky-400'
                              : 'bg-slate-800 text-white border-slate-700'
                          }`}>
                            {report.status}
                          </span>
                        </div>

                        {/* Trending Alert Tag */}
                        {isTrending && (
                          <div className="absolute bottom-2.5 left-2.5">
                            <span className="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[9px] font-bold uppercase tracking-wider flex items-center gap-0.5 shadow-sm border border-amber-400 animate-pulse">
                              <Flame className="w-3 h-3 fill-white" />
                              <span>Trending</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Right Side: Description Content */}
                      <div className="flex-1 flex flex-col justify-between space-y-3 min-w-0">
                        <div className="space-y-1.5">
                          {/* Meta Line */}
                          <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 font-medium font-mono">
                            <span className="text-sky-600 font-bold uppercase">{report.category}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {report.date}
                            </span>
                            <span>•</span>
                            <span className={`font-semibold uppercase tracking-wider ${
                              report.severity === 'Critical' || report.severity === 'High' ? 'text-rose-600' : 'text-slate-500'
                            }`}>
                              Severity: {report.severity}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className="font-display font-bold text-base sm:text-lg text-slate-950 leading-snug tracking-tight">
                            {report.title}
                          </h3>

                          {/* Description */}
                          <p className="font-sans text-slate-500 text-xs sm:text-sm leading-relaxed">
                            {report.description}
                          </p>
                        </div>

                        {/* Bottom Line: Location & Upvote action */}
                        <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-100 gap-2">
                          {/* Location marker */}
                          <div className="flex items-center gap-1 text-slate-400 text-[11px] font-sans truncate max-w-[150px] sm:max-w-[200px]">
                            <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                            <span className="truncate">{report.location}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Expand toggle */}
                            <button
                              onClick={() => setExpandedId(isExpanded ? null : report.id)}
                              className="px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                            >
                              {isExpanded ? (
                                <><span>Hide details</span><ChevronUp className="w-3.5 h-3.5" /></>
                              ) : (
                                <><span>Inspect workflow</span><ChevronDown className="w-3.5 h-3.5" /></>
                              )}
                            </button>

                            {/* Upvote Button */}
                            <button
                              onClick={() => onUpvote(report.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                                report.hasUpvoted
                                  ? 'bg-sky-500 text-white'
                                  : 'bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-100/60'
                              }`}
                              id={`upvote-btn-${report.id}`}
                            >
                              <ThumbsUp className={`w-3.5 h-3.5 ${report.hasUpvoted ? 'fill-white text-sky-500' : ''}`} />
                              <span>{report.upvotes}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Immersive Action Suite (Phases 2, 3, 4, 5) */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-slate-100 pt-5 mt-2 space-y-6 overflow-hidden"
                          id={`report-expanded-panel-${report.id}`}
                        >
                          {/* Inner Layout: Bento grid columns inside the expansion */}
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                            
                            {/* Column A (Col span 7): AI Priority details & Community vouching */}
                            <div className="lg:col-span-7 space-y-4">
                              
                              {/* Phase 4: Gorgeous AI Urgency Rationale Card */}
                              <div className={`p-4 rounded-xl border relative overflow-hidden ${cardColor}`}>
                                <div className="flex items-center gap-2 mb-2">
                                  <span className={`w-2.5 h-2.5 rounded-full ${badgeColor} animate-pulse`} />
                                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono flex items-center gap-1">
                                    <ShieldAlert className="w-4 h-4 text-slate-700 shrink-0" />
                                    <span>Phase 4 – AI Urgency Score:</span>
                                    <span className="font-extrabold">{report.severity}</span>
                                  </h4>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed font-sans mb-3">
                                  {report.urgencyReason}
                                </p>
                                <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
                                  <span>Neural Match: {report.confidence}%</span>
                                  <span>•</span>
                                  <span>Waste Index: {report.estimatedLoss}</span>
                                </div>
                              </div>

                              {/* Phase 3: Community Verification / Vouch module */}
                              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 space-y-3">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                                      Phase 3 – Locality Consensus
                                    </h4>
                                    <p className="text-[11px] text-slate-400 mt-0.5">
                                      Active validations trigger auto-scaling priority scores.
                                    </p>
                                  </div>
                                  <span className="text-[11px] font-bold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                                    {report.verifications} residents vouched
                                  </span>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                                  <button
                                    onClick={() => onVerify(report.id)}
                                    disabled={report.hasVerified}
                                    className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                                      report.hasVerified
                                        ? 'bg-emerald-50 border-emerald-100 text-emerald-700 cursor-not-allowed'
                                        : 'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/20 text-slate-700 hover:text-sky-700'
                                    }`}
                                  >
                                    {report.hasVerified ? (
                                      <>
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        <span>You Vouched For This</span>
                                      </>
                                    ) : (
                                      <>
                                        <CheckCircle2 className="w-4 h-4 text-slate-400" />
                                        <span>Verify & Confirm This Issue</span>
                                      </>
                                    )}
                                  </button>
                                  
                                  {/* Explanatory text */}
                                  <div className="text-[10px] text-slate-400 flex items-center gap-1 max-w-[200px]">
                                    <Info className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                                    <span>Crossing 5, 10, or 15 vouches elevates urgency.</span>
                                  </div>
                                </div>
                              </div>

                            </div>

                            {/* Column B (Col span 5): Smart Plumber matching */}
                            <div className="lg:col-span-5">
                              {/* Phase 2: Recommended Plumber card */}
                              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 h-full flex flex-col justify-between space-y-4">
                                <div>
                                  <span className="text-[9px] font-mono font-bold text-sky-600 uppercase tracking-widest block mb-2">
                                    Phase 2 – Smart Dispatch Partner
                                  </span>
                                  
                                  {report.plumber ? (
                                    <div className="space-y-3 font-sans">
                                      <div className="flex items-center gap-3">
                                        <img 
                                          src={report.plumber.avatar} 
                                          alt={report.plumber.name} 
                                          className="w-10 h-10 rounded-full border border-slate-200 object-cover shrink-0"
                                          referrerPolicy="no-referrer"
                                        />
                                        <div>
                                          <h4 className="font-bold text-slate-800 text-sm leading-tight">
                                            {report.plumber.name}
                                          </h4>
                                          <div className="flex items-center gap-1 text-[10.5px] text-amber-500 font-semibold mt-0.5">
                                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                                            <span>{report.plumber.rating} Rating</span>
                                            <span className="text-slate-300">•</span>
                                            <span className="text-emerald-600">{report.plumber.availability}</span>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="text-[11px] text-slate-500 space-y-1.5 bg-white p-2.5 rounded-lg border border-slate-200/60 font-medium">
                                        <div className="flex justify-between">
                                          <span>Estimated Arrival:</span>
                                          <span className="text-slate-700 font-bold">{report.plumber.arrivalTime}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span>Response Class:</span>
                                          <span className="text-sky-600 font-bold">Priority-Grade Plumber</span>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="py-6 text-center text-xs text-slate-400">
                                      Calculating plumber routing payload...
                                    </div>
                                  )}
                                </div>

                                {/* Plumber action button triggers */}
                                <div className="flex items-center gap-2">
                                  {report.plumber && (
                                    <a 
                                      href={`tel:${report.plumber.phone}`}
                                      className="flex-1 py-2 px-3 border border-slate-200 hover:border-slate-300 bg-white text-slate-700 rounded-lg text-xs font-bold text-center flex items-center justify-center gap-1 cursor-pointer"
                                    >
                                      <Phone className="w-3.5 h-3.5" />
                                      <span>Call Plumber</span>
                                    </a>
                                  )}
                                  <button
                                    onClick={() => alert(`Municipal work-order dispatched to plumber! Check status below.`)}
                                    className="flex-1 py-2 px-3 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-xs font-bold text-center cursor-pointer"
                                  >
                                    Dispatch Update
                                  </button>
                                </div>
                              </div>
                            </div>

                          </div>

                          {/* Phase 5: Resolution Tracking Timeline (Horizontal layout across full expanded width) */}
                          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 space-y-5">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div>
                                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                                  Phase 5 – Municipal Resolution Tracking
                                </h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                  Complete transparency of the defect workflow from submission to closure.
                                </p>
                              </div>
                              
                              {/* Admin demo trigger to advance the pipeline */}
                              <button
                                onClick={() => onAdvanceTimeline(report.id)}
                                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer self-start sm:self-center"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                                <span>Advance Step (Demo)</span>
                              </button>
                            </div>

                            {/* Timeline Stepper Graphics */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative pt-2">
                              {timelineSteps.map((step, idx) => {
                                const isPassed = report.timelineStep >= idx;
                                const isCurrent = report.timelineStep === idx;
                                const StepIcon = step.icon;

                                return (
                                  <div key={step.label} className="flex flex-col items-center text-center space-y-1.5 relative">
                                    {/* Line connector for large screens */}
                                    {idx < 4 && (
                                      <div className="hidden sm:block absolute top-4 left-1/2 w-full h-0.5 bg-slate-200 z-0">
                                        <div 
                                          className="h-full bg-emerald-500 transition-all duration-500" 
                                          style={{ width: report.timelineStep > idx ? '100%' : '0%' }}
                                        />
                                      </div>
                                    )}

                                    {/* Circle Icon Indicator */}
                                    <div className={`w-8.5 h-8.5 rounded-full border flex items-center justify-center relative z-10 transition-all duration-300 ${
                                      isPassed 
                                        ? 'bg-emerald-500 border-emerald-400 text-white shadow-xs' 
                                        : 'bg-white border-slate-200 text-slate-400'
                                    } ${isCurrent ? 'ring-4 ring-emerald-100 animate-pulse' : ''}`}>
                                      {isPassed && report.timelineStep > idx ? (
                                        <Check className="w-4 h-4 stroke-[3]" />
                                      ) : (
                                        <StepIcon className="w-4 h-4" />
                                      )}
                                    </div>

                                    {/* Text info */}
                                    <div className="space-y-0.5">
                                      <span className={`text-[11px] font-bold block ${
                                        isPassed ? 'text-slate-800' : 'text-slate-400'
                                      }`}>
                                        {step.label}
                                      </span>
                                      <span className="text-[9px] text-slate-400 block leading-tight max-w-[100px] mx-auto">
                                        {step.desc}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-slate-50 rounded-xl border border-slate-200/50 p-6"
              id="feed-empty-state"
            >
              <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-pulse" />
              <h3 className="font-display font-bold text-lg text-slate-800 mb-2">No Reports Found</h3>
              <p className="font-sans text-slate-500 text-sm max-w-sm mx-auto">
                No issues match your current filters. Select "All" categories and statuses or clear your search input to view options.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
