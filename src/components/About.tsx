import { Shield, Users, Heart, Sparkles, Droplet } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      title: 'Water Conservation',
      description: 'Plugging leaks early is our single greatest leverage point for city-wide and society-wide resource security.',
      icon: Droplet,
      iconColor: 'text-sky-500 bg-sky-50 border-sky-100'
    },
    {
      title: 'AI Diagnostics',
      description: 'Using high-speed neural vision models to categorize water defects, bypass red tape, and dispatch repair agents instantly.',
      icon: Sparkles,
      iconColor: 'text-sky-500 bg-sky-50 border-sky-100'
    },
    {
      title: 'Civic Collaboration',
      description: 'Uniting local communities, housing councils, and public service plumbers into a single cohesive network.',
      icon: Users,
      iconColor: 'text-sky-500 bg-sky-50 border-sky-100'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 border-t border-sky-100 relative">
      {/* Wave decorative SVG */}
      <div className="absolute top-0 inset-x-0 h-10 overflow-hidden pointer-events-none opacity-50">
        <svg className="w-full h-full fill-white" viewBox="0 0 1440 74" preserveAspectRatio="none">
          <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Card Wrapper */}
        <div className="bg-white rounded-xl border border-sky-100 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="about-card">
          
          {/* Text Info (Col span 6) */}
          <div className="lg:col-span-6 space-y-6" id="about-text-content">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-[10px] font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5 text-sky-600" />
              <span>Our Core Philosophy</span>
            </div>
            
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-2">
              Preserving Water, Empowering Communities
            </h2>
            
            <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
              AquaPlus is a citizen-first social utility framework. We believe that addressing municipal resource waste shouldn't involve endless calls, complicated paperwork, or bureaucracy. 
            </p>
            
            <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
              By combining on-the-spot AI photo recognition with a crowd-sourced validation mechanism, AquaPlus enables neighborhoods to identify, tag, verify, and resolve water leaks and drainage blockages in hours rather than weeks.
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-sky-100 border-2 border-white flex items-center justify-center font-bold text-[10px] text-sky-800">AP</div>
                <div className="w-8 h-8 rounded-full bg-teal-100 border-2 border-white flex items-center justify-center font-bold text-[10px] text-teal-800">CO</div>
                <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center font-bold text-[10px] text-blue-800">AI</div>
              </div>
              <p className="font-sans text-slate-400 text-xs italic">
                Join thousands of neighborhood residents monitoring conservation goals.
              </p>
            </div>
          </div>

          {/* Pillars List (Col span 6) */}
          <div className="lg:col-span-6 space-y-6" id="about-values">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="flex gap-4 items-start bg-slate-50/50 hover:bg-slate-50 border border-transparent hover:border-sky-200/40 rounded-xl p-4.5 transition-all duration-300"
                  id={`value-item-${v.title.toLowerCase().replace(' ', '-')}`}
                >
                  <div className={`w-11 h-11 rounded-lg flex items-center justify-center border shrink-0 ${v.iconColor}`}>
                    <Icon className="w-5.5 h-5.5 text-sky-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-sm sm:text-base text-slate-800">
                      {v.title}
                    </h4>
                    <p className="font-sans text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
