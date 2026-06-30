import { Droplet, Wrench, CloudRain, Waves, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface WhatYouCanReportProps {
  onSelectCategory: (category: 'Water Leakage' | 'Broken Taps' | 'Water Logging' | 'Blocked Drains') => void;
}

export default function WhatYouCanReport({ onSelectCategory }: WhatYouCanReportProps) {
  const categories = [
    {
      title: 'Water Leakage' as const,
      description: 'Burst pipelines, joint leaks, or underground seepage wasting municipal water supply.',
      icon: Droplet,
      iconColor: 'text-sky-500 bg-white border-sky-100',
      tagline: 'Wasting clean water',
      highlightColor: 'hover:border-sky-200 hover:shadow-sky-100/30'
    },
    {
      title: 'Broken Taps' as const,
      description: 'Dripping public valves, snapped fountain handles, or faulty community bathroom fixtures.',
      icon: Wrench,
      iconColor: 'text-sky-500 bg-white border-sky-100',
      tagline: 'Damaged community valves',
      highlightColor: 'hover:border-sky-200 hover:shadow-sky-100/30'
    },
    {
      title: 'Water Logging' as const,
      description: 'Rainwater accumulation, deep road flooding, or stagnant pool creation due to poor drainage.',
      icon: CloudRain,
      iconColor: 'text-sky-500 bg-white border-sky-100',
      tagline: 'Flooded streets & sidewalks',
      highlightColor: 'hover:border-sky-200 hover:shadow-sky-100/30'
    },
    {
      title: 'Blocked Drains' as const,
      description: 'Sewage blockages, storm drain grate obstructions, or trash accumulation choking flow.',
      icon: Waves,
      iconColor: 'text-sky-500 bg-white border-sky-100',
      tagline: 'Obstructed flow systems',
      highlightColor: 'hover:border-sky-200 hover:shadow-sky-100/30'
    },
  ];

  return (
    <section id="categories" className="py-20 bg-white border-y border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-4"
            id="report-section-heading"
          >
            What can you report?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-sans text-slate-500 text-sm sm:text-base max-w-lg mx-auto"
            id="report-section-subheading"
          >
            Identify municipal or domestic water defects using our instant AI scanning suite.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="categories-grid">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                id={`category-card-${cat.title.toLowerCase().replace(' ', '-')}`}
                className={`bg-slate-50/50 rounded-xl p-5 border border-slate-100 transition-all duration-300 flex flex-col justify-between text-center items-center ${cat.highlightColor}`}
              >
                <div className="flex flex-col items-center">
                  {/* Category Icon */}
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border mb-3 shrink-0 ${cat.iconColor}`}>
                    <Icon className="w-5 h-5 text-sky-500" />
                  </div>

                  {/* Tagline */}
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1 font-mono">
                    {cat.tagline}
                  </span>

                  {/* Title */}
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-800 mb-2">
                    {cat.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                {/* Simulated Quick Action CTA */}
                <button
                  onClick={() => onSelectCategory(cat.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors group mt-auto"
                  id={`cat-cta-${cat.title.toLowerCase().replace(' ', '-')}`}
                >
                  <span>Test with Demo AI</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
