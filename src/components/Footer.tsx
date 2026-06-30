import { Droplets, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800" id="aquaplus-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Logo emblem */}
          <div 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 cursor-pointer group"
            id="footer-logo-container"
          >
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white">
              <Droplets className="w-4.5 h-4.5 fill-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Aqua<span className="text-sky-400">Plus</span>
            </span>
          </div>

          {/* Quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
            <button 
              onClick={() => onNavigate('home')} 
              className="hover:text-sky-400 transition-colors"
              id="footer-link-home"
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate('report')} 
              className="hover:text-sky-400 transition-colors"
              id="footer-link-report"
            >
              Report Issue
            </button>
            <button 
              onClick={() => onNavigate('community')} 
              className="hover:text-sky-400 transition-colors"
              id="footer-link-community"
            >
              Community Issues
            </button>
            <button 
              onClick={() => onNavigate('about')} 
              className="hover:text-sky-400 transition-colors"
              id="footer-link-about"
            >
              About
            </button>
          </nav>

        </div>

        {/* Bottom copyright line and trust claim */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono">
          <p>© {currentYear} AquaPlus. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Empowering community conservation</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>locally</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
