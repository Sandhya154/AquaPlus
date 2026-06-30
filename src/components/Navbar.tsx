import { Droplets, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'map-section', label: 'Locality Map' },
    { id: 'report', label: 'Report Issue' },
    { id: 'community', label: 'Community Issues' },
    { id: 'about', label: 'About' },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-sky-100 transition-all duration-300"
      id="aquaplus-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => onNavigate('home')}
            id="logo-container"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-sky-500 text-white shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Droplets className="w-5 h-5 fill-white" />
              <motion.div 
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2.5,
                  ease: "easeInOut"
                }}
                className="absolute -top-0.5 -right-0.5 text-sky-200"
              >
                <Sparkles className="w-3 h-3 fill-sky-200" />
              </motion.div>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              Aqua<span className="text-sky-500">Plus</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" id="desktop-nav">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? 'text-sky-600 font-semibold' 
                      : 'text-slate-500 hover:text-sky-500 hover:bg-sky-50/50'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-sky-50 border border-sky-100/65 rounded-lg -z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions / Info Tag (Clean, literal representation) */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-xs font-semibold font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></span>
              AI Core Active
            </div>
            <button
              onClick={() => onNavigate('report')}
              className="px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold shadow-md shadow-sky-200 transform active:scale-95 transition-all duration-200"
              id="header-cta-button"
            >
              Report Issue
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
