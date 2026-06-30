import { useState, useRef } from 'react';
import { Upload, Sparkles, CheckCircle2, ArrowRight, RefreshCw, MapPin, AlertTriangle, HelpCircle, FileText, Star, Phone, Check, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Report } from '../types';
import { samplePreloads, mockPlumbers } from '../mockData';

interface ReportSimulatorProps {
  onAddReport: (newReport: Omit<Report, 'id' | 'date' | 'upvotes' | 'hasUpvoted'>) => void;
}

export default function ReportSimulator({ onAddReport }: ReportSimulatorProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [customFile, setCustomFile] = useState<{ name: string; url: string } | null>(null);
  const [userLocation, setUserLocation] = useState('');
  const [userDescription, setUserDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Plumber booking mock
  const [isPlumberBooked, setIsPlumberBooked] = useState(false);

  // Scan outputs
  const [scanResult, setScanResult] = useState<{
    detectedCategory: 'Water Leakage' | 'Broken Taps' | 'Water Logging' | 'Blocked Drains';
    confidence: number;
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    estimatedWaste: string;
    suggestedAction: string;
    urgencyReason: string;
    plumber: typeof mockPlumbers[0];
  } | null>(null);
  
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger GPS Simulation
  const handleGPSAutoDetect = () => {
    const locations = [
      'Greenwood Residency Block C, Sector 4',
      'East Wing Entrance, Lane 2, Sector 4',
      'Clubhouse Gate 1, Sector 4',
      'Central Boulevard Near Main Pipeline Junction',
      'Lakeview Layout Crossing Road'
    ];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
    setUserLocation(randomLoc);
  };

  const startScan = () => {
    if (selectedPreset === null && !customFile) return;
    
    setIsScanning(true);
    setScanProgress(0);
    setScanResult(null);
    setIsSubmitted(false);
    setIsPlumberBooked(false);

    let progress = 0;
    scanIntervalRef.current = setInterval(() => {
      progress += 4;
      setScanProgress(progress);
      if (progress >= 100) {
        if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
        
        // Pick preset or randomize if custom
        const item = selectedPreset !== null ? samplePreloads[selectedPreset] : null;
        const category = item ? item.category : 'Water Leakage';
        
        // Match plumber
        let plumber = mockPlumbers[0];
        if (category === 'Broken Taps') plumber = mockPlumbers[0];
        else if (category === 'Water Logging') plumber = mockPlumbers[1];
        else if (category === 'Blocked Drains') plumber = mockPlumbers[2];

        // Specific fields
        const severity = item ? item.severity : 'High';
        const estimatedWaste = item ? item.estimatedLoss : '10 - 15 Liters / hr';
        const suggestedAction = item ? item.aiRecommendation : 'Isolate supply gates and fit a high-pressure brass collar.';
        const urgencyReason = item ? item.urgencyReason : 'Wastes clean supply water near foundations, threatening long-term concrete stability.';

        setTimeout(() => {
          setIsScanning(false);
          setScanResult({
            detectedCategory: category,
            confidence: Math.round(94 + Math.random() * 5 * 10) / 10,
            severity,
            estimatedWaste,
            suggestedAction,
            urgencyReason,
            plumber
          });
        }, 400);
      }
    }, 80);
  };

  const selectPresetImage = (idx: number) => {
    setCustomFile(null);
    setSelectedPreset(idx);
    setScanResult(null);
    setIsSubmitted(false);
    setIsPlumberBooked(false);
    setUserLocation(samplePreloads[idx].location);
    setUserDescription(`Noticed a ${samplePreloads[idx].title.toLowerCase()}. ${samplePreloads[idx].description}`);
  };

  const handleMockUpload = () => {
    setCustomFile({
      name: 'leakage_survey_block_c.jpeg',
      url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80'
    });
    setSelectedPreset(null);
    setScanResult(null);
    setIsSubmitted(false);
    setIsPlumberBooked(false);
    setUserLocation('Block C Outer Compound Wall');
    setUserDescription('Underground secondary line seems to be cracking, moisture leaking onto walkway.');
  };

  const handleSubmitReport = () => {
    if (!scanResult) return;
    
    const activeItem = selectedPreset !== null ? samplePreloads[selectedPreset] : null;
    const category = scanResult.detectedCategory;
    
    onAddReport({
      category,
      title: userDescription.split('.')[0] || `AI Scan: ${category}`,
      description: userDescription || 'Identified water defect verified via on-site diagnostic vision models.',
      location: userLocation || 'Sector 4, Greenwood Layout',
      imageUrl: activeItem ? activeItem.imageUrl : (customFile?.url || 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80'),
      status: 'AI Detected',
      
      severity: scanResult.severity,
      confidence: scanResult.confidence,
      estimatedLoss: scanResult.estimatedWaste,
      aiRecommendation: scanResult.suggestedAction,
      urgencyReason: scanResult.urgencyReason,
      verifications: 1,
      timelineStep: 0, // Starts at 'Reported' stage
      plumber: scanResult.plumber,
      latitude: 25 + Math.random() * 55, // For pins mapping
      longitude: 20 + Math.random() * 60
    });

    setIsSubmitted(true);
  };

  const resetSimulator = () => {
    setSelectedPreset(null);
    setCustomFile(null);
    setIsScanning(false);
    setScanProgress(0);
    setScanResult(null);
    setUserLocation('');
    setUserDescription('');
    setIsSubmitted(false);
    setIsPlumberBooked(false);
  };

  return (
    <section id="report" className="py-20 bg-white border-t border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-[11px] font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>AI CORE TESTING SANDBOX</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4" id="sim-heading">
            AI Water Issue Detection Suite
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base max-w-lg mx-auto" id="sim-subheading">
            Test our next-generation image processing model. Upload a defect photo or choose from presets to simulate real-time AI scanning, plumber matching, and priority score allocation.
          </p>
        </div>

        {/* Simulator Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto" id="sim-container">
          
          {/* Input Panel (Col span 6) */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-sky-100 p-6 sm:p-8 shadow-sm space-y-6" id="sim-input-panel">
            
            {/* Step A: Select Photo Source */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-sky-50 text-sky-600 flex items-center justify-center text-xs font-bold font-mono border border-sky-100">1</span>
                  <span>Select or Upload Defect Photo</span>
                </label>
                {(selectedPreset !== null || customFile) && (
                  <button 
                    onClick={resetSimulator} 
                    className="text-[11px] font-bold text-rose-500 hover:text-rose-600 cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Presets Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {samplePreloads.map((preload, idx) => (
                  <button
                    key={preload.category}
                    onClick={() => selectPresetImage(idx)}
                    disabled={isScanning}
                    className={`group relative rounded-lg overflow-hidden border-2 text-left transition-all duration-300 aspect-video ${
                      selectedPreset === idx 
                        ? 'border-sky-500 ring-2 ring-sky-100 shadow-xs' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img 
                      src={preload.imageUrl} 
                      alt={preload.category} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-950/20 to-transparent flex flex-col justify-end p-1.5">
                      <span className="text-[10px] font-bold text-white leading-tight truncate">{preload.category}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Mock Upload Drag & Drop Area */}
              <div 
                onClick={() => { if (!isScanning) handleMockUpload(); }}
                className={`border border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-300 ${
                  customFile 
                    ? 'border-sky-400 bg-sky-50/20' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {customFile ? (
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 mx-auto border border-sky-100">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-slate-800">{customFile.name}</p>
                    <p className="text-[10px] text-slate-400">Mock simulation active</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <Upload className="w-6 h-6 text-slate-400 mx-auto animate-pulse" />
                    <p className="text-xs font-bold text-slate-700">Simulate Upload Photo</p>
                    <p className="text-[9px] text-slate-400">Click to import custom on-site snap</p>
                  </div>
                )}
              </div>
            </div>

            {/* Description Text Input */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-sky-50 text-sky-600 flex items-center justify-center text-xs font-bold font-mono border border-sky-100">2</span>
                <span>Enter Defect Description</span>
              </label>
              <textarea
                rows={2}
                placeholder="Describe what you see (leak intensity, bubbling, snapping faucet...)"
                value={userDescription}
                disabled={isScanning}
                onChange={(e) => setUserDescription(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 focus:border-sky-400 focus:bg-white focus:outline-hidden rounded-xl text-xs sm:text-sm text-slate-700 transition-all font-sans"
              />
            </div>

            {/* Step B: Location Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-sky-50 text-sky-600 flex items-center justify-center text-xs font-bold font-mono border border-sky-100">3</span>
                  <span>Enter Locality or Street</span>
                </label>
                <button 
                  onClick={handleGPSAutoDetect}
                  disabled={isScanning}
                  className="text-[10px] font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer"
                >
                  <MapPin className="w-3 h-3 text-sky-500 animate-bounce" />
                  Auto-Detect GPS
                </button>
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Block A compound, Sector 4"
                  value={userLocation}
                  disabled={isScanning}
                  onChange={(e) => setUserLocation(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-sky-400 focus:bg-white focus:outline-hidden rounded-xl text-xs sm:text-sm text-slate-700 transition-all font-sans"
                />
              </div>
            </div>

            {/* Step C: Core Scan Trigger Button */}
            <div className="pt-1">
              <button
                onClick={startScan}
                disabled={isScanning || (selectedPreset === null && !customFile)}
                className={`w-full py-3.5 px-6 rounded-lg text-white font-bold text-xs tracking-wider uppercase shadow-md flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                  isScanning 
                    ? 'bg-slate-400 cursor-not-allowed shadow-none'
                    : selectedPreset !== null || customFile
                    ? 'bg-sky-500 hover:bg-sky-600 shadow-sky-100 hover:shadow-sky-200 active:scale-99'
                    : 'bg-slate-200 cursor-not-allowed shadow-none text-slate-400'
                }`}
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing Image Spectrum... {scanProgress}%</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-sky-200 fill-sky-200 animate-spin-slow" />
                    <span>Analyze with AquaPlus AI</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output / Results Panel (Col span 6) */}
          <div className="lg:col-span-6 flex flex-col h-full justify-between" id="sim-output-panel">
            <div className="bg-slate-900 text-slate-100 rounded-xl border border-slate-800 p-6 flex-1 flex flex-col justify-between shadow-lg relative overflow-hidden min-h-[420px]">
              
              {/* Scan Bar Highlight */}
              {isScanning && (
                <motion.div 
                  className="absolute inset-x-0 h-1 bg-sky-400 shadow-[0_0_12px_rgba(14,165,233,1)] z-10"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                />
              )}

              {/* Panel Header */}
              <div className="flex justify-between items-center text-[10px] text-sky-400 font-mono tracking-widest uppercase border-b border-slate-850 pb-3 mb-4">
                <span>[AI VISION REPORT OUTPUT]</span>
                {isScanning ? (
                  <span className="animate-pulse flex items-center gap-1 text-amber-400 font-bold">
                    PROCESSING...
                  </span>
                ) : scanResult ? (
                  <span className="text-emerald-400 font-bold">DIAGNOSTIC READOUT AVAILABLE</span>
                ) : (
                  <span className="text-slate-500">AWAITING TRIGGER</span>
                )}
              </div>

              {/* Content States */}
              <div className="my-auto">
                <AnimatePresence mode="wait">
                  {isScanning ? (
                    /* Scanning state overlay animation */
                    <motion.div
                      key="scanning"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-10 space-y-4"
                    >
                      {/* Circle Pulsing Scanning Radar */}
                      <div className="relative w-20 h-20 rounded-full border-2 border-dashed border-sky-400 flex items-center justify-center text-sky-400 mx-auto animate-spin duration-10000">
                        <div className="w-14 h-14 rounded-full bg-slate-800/40 flex items-center justify-center border border-sky-500/20 shadow-lg shadow-sky-500/10">
                          <RefreshCw className="w-6 h-6 animate-spin text-sky-400" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold tracking-tight">AI Spectral Matching Active</p>
                        <p className="text-[10px] text-slate-400 font-mono">Neural Confidence threshold: &gt;90%</p>
                      </div>
                    </motion.div>
                  ) : scanResult ? (
                    /* SCAN REPORT WITH COMPREHENSIVE WORKFLOW */
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4 text-xs"
                    >
                      {/* Phase 1: Basic AI detection indicators */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800 font-mono">
                          <span className="text-slate-400 block text-[9px] uppercase">Detected Defect</span>
                          <span className="text-sky-300 font-bold block mt-0.5 text-xs truncate">{scanResult.detectedCategory}</span>
                        </div>
                        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800 font-mono">
                          <span className="text-slate-400 block text-[9px] uppercase">Confidence Rating</span>
                          <span className="text-emerald-400 font-bold block mt-0.5 text-xs">{scanResult.confidence}%</span>
                        </div>
                        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800 font-mono col-span-2">
                          <span className="text-slate-400 block text-[9px] uppercase">Est. Water Loss Rate</span>
                          <span className="text-indigo-300 font-bold block mt-0.5 text-xs">{scanResult.estimatedWaste}</span>
                        </div>
                      </div>

                      {/* Phase 4: Beautiful Urgency card */}
                      <div className={`p-3 rounded-lg border flex items-start gap-2.5 ${
                        scanResult.severity === 'Critical' || scanResult.severity === 'High'
                          ? 'bg-rose-500/10 border-rose-500/25'
                          : scanResult.severity === 'Medium'
                          ? 'bg-amber-500/10 border-amber-500/25'
                          : 'bg-emerald-500/10 border-emerald-500/25'
                      }`}>
                        <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${
                          scanResult.severity === 'Critical' || scanResult.severity === 'High'
                            ? 'bg-rose-500/20 text-rose-300'
                            : scanResult.severity === 'Medium'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          <ShieldAlert className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-200">AI Urgency Rating:</span>
                            <span className={`font-mono font-bold uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded ${
                              scanResult.severity === 'Critical' || scanResult.severity === 'High'
                                ? 'bg-rose-500/30 text-rose-300'
                                : scanResult.severity === 'Medium'
                                ? 'bg-amber-500/30 text-amber-300'
                                : 'bg-emerald-500/30 text-emerald-300'
                            }`}>
                              {scanResult.severity}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-relaxed mt-1 font-sans">
                            {scanResult.urgencyReason}
                          </p>
                        </div>
                      </div>

                      {/* AI generated recommendation */}
                      <div className="space-y-1 font-sans">
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">AI Technical Recommendation</span>
                        <p className="text-[11px] text-slate-300 leading-relaxed bg-slate-850 p-2.5 rounded-lg border border-slate-800">
                          {scanResult.suggestedAction}
                        </p>
                      </div>

                      {/* Phase 2: Recommended Plumber */}
                      <div className="bg-slate-850 p-3 rounded-lg border border-slate-800 space-y-2">
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Smart Plumber Recommendation</span>
                        <div className="flex items-center justify-between gap-3 font-sans">
                          <div className="flex items-center gap-2">
                            <img 
                              src={scanResult.plumber.avatar} 
                              alt={scanResult.plumber.name} 
                              className="w-8 h-8 rounded-full border border-slate-700 object-cover shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <h4 className="font-bold text-slate-200 text-xs">{scanResult.plumber.name}</h4>
                              <div className="flex items-center gap-1 text-[10px] text-amber-400">
                                <Star className="w-3 h-3 fill-amber-400" />
                                <span className="font-bold text-slate-300">{scanResult.plumber.rating}</span>
                                <span className="text-slate-500">•</span>
                                <span className="text-emerald-400 font-semibold">{scanResult.plumber.availability}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <a 
                              href={`tel:${scanResult.plumber.phone}`}
                              className="w-7 h-7 bg-slate-800 border border-slate-700 rounded flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                              title="Call"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => setIsPlumberBooked(true)}
                              disabled={isPlumberBooked}
                              className={`px-2.5 py-1.5 text-[10px] font-bold rounded tracking-wide transition-all ${
                                isPlumberBooked
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-not-allowed'
                                  : 'bg-sky-500 hover:bg-sky-600 text-white cursor-pointer'
                              }`}
                            >
                              {isPlumberBooked ? (
                                <span className="flex items-center gap-0.5"><Check className="w-3 h-3" /> Booked</span>
                              ) : (
                                <span>Book Service</span>
                              )}
                            </button>
                          </div>
                        </div>
                        {isPlumberBooked && (
                          <p className="text-[9px] text-emerald-400 font-semibold text-center italic mt-1 font-sans">
                            ✓ Plumber dispatch confirmed! Estimated arrival: {scanResult.plumber.arrivalTime}
                          </p>
                        )}
                      </div>

                    </motion.div>
                  ) : (
                    /* Idle state placeholder */
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12 space-y-3 font-sans"
                    >
                      <HelpCircle className="w-10 h-10 text-slate-700 mx-auto animate-bounce" />
                      <div className="space-y-1 text-center">
                        <p className="text-xs font-bold text-slate-400 font-mono tracking-wider">[AI DIAGNOSTIC STANDBY]</p>
                        <p className="text-xs text-slate-500 max-w-xs mx-auto">
                          Select a water issue template or click import to upload a custom picture. Run the AI parser to calculate diagnostics.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Panel Footer Action */}
              <div className="border-t border-slate-850 pt-4 mt-4" id="sim-output-footer">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 p-3 rounded-lg text-center text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Report Logged in Community Feed! Scroll below.</span>
                  </motion.div>
                ) : scanResult ? (
                  <button
                    onClick={handleSubmitReport}
                    className="w-full py-3 px-4 rounded-lg bg-sky-500 hover:bg-sky-600 active:scale-98 transition-all text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                    id="submit-to-feed-btn"
                  >
                    <span>Submit Community Report</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="text-center text-[10px] text-slate-500 italic">
                    All scanned properties will compile to this report panel.
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
