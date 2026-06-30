import { ArrowRight, Sparkles, Droplets, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onReportClick: () => void;
  onViewIssuesClick: () => void;
}

export default function Hero({ onReportClick, onViewIssuesClick }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative overflow-hidden bg-gradient-to-b from-white to-sky-50/50 pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-24 lg:pb-36"
    >
      {/* Decorative ambient background ripples */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-12 left-10 w-72 h-72 rounded-full bg-sky-200/20 blur-3xl animate-pulse" />
        <div className="absolute top-40 right-20 w-96 h-96 rounded-full bg-blue-200/20 blur-3xl animate-pulse duration-5000" />
        
        {/* SVG stylized grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Subtle Feature Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-xs font-semibold mb-6 tracking-wide uppercase"
          id="hero-badge"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-500 animate-spin-slow" />
          <span>Next-Gen Water Protection</span>
        </motion.div>

        {/* Hero Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-tight text-slate-900 leading-[1.1] mb-6"
          id="hero-heading"
        >
          Report. Detect. <span className="text-sky-500">Resolve.</span>
        </motion.h1>

        {/* Hero Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
          className="max-w-2xl mx-auto font-sans text-base sm:text-lg text-slate-500 leading-relaxed mb-10"
          id="hero-subheading"
        >
          Helping communities identify and solve water-related problems through AI and community collaboration.
        </motion.p>

        {/* Hero Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          id="hero-actions"
        >
          <button
            onClick={onReportClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-sky-500 text-white font-bold rounded-lg shadow-lg shadow-sky-200 hover:bg-sky-600 transition-all duration-200 flex items-center justify-center gap-2 group"
            id="hero-report-btn"
          >
            <span>Report an Issue</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onViewIssuesClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-white border-2 border-sky-500 text-sky-500 font-bold rounded-lg hover:bg-sky-50 transition-all duration-200 flex items-center justify-center gap-2"
            id="hero-community-btn"
          >
            <span>View Community Issues</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </button>
        </motion.div>

        {/* Dynamic, minimalist trust markers representing actual homepage values */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto gap-6 pt-10 border-t border-slate-100 text-center text-slate-500 text-sm"
          id="hero-stats"
        >
          <div className="flex flex-col items-center gap-1">
            <span className="font-display font-bold text-3xl text-sky-600">2 Secs</span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">AI Detection Speed</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-display font-bold text-3xl text-sky-600">100%</span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Community Owned</span>
          </div>
          <div className="flex flex-col items-center gap-1 col-span-2 md:col-span-1">
            <span className="font-display font-bold text-3xl text-sky-600">Zero Waste</span>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Conservation Goal</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
