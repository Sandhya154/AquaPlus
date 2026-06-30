import { useState } from 'react';
import { Upload, Sparkles, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      number: 1,
      title: 'Upload Photo',
      description: 'Snap a picture of the water-related issue in your household or local community and upload it on our platform. No complex documentation needed.',
      icon: Upload,
      color: 'bg-sky-500',
      badgeColor: 'bg-sky-50 border-sky-100 text-sky-600',
      mockGraphic: (
        <div className="relative w-full h-48 sm:h-56 bg-white rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center p-4 overflow-hidden shadow-xs">
          <motion.div 
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="w-14 h-14 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 mb-3 border border-sky-100"
          >
            <Upload className="w-6 h-6" />
          </motion.div>
          <span className="text-sm font-semibold text-slate-700">tap_leakage_2026.png</span>
          <span className="text-xs text-slate-400 mt-1">4.2 MB (Image Upload Complete)</span>
          {/* Subtle water splash details in background */}
          <div className="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-sky-100/30 blur-lg" />
          <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-blue-100/30 blur-lg" />
        </div>
      )
    },
    {
      number: 2,
      title: 'AI Detects Issue',
      description: 'AquaPlus’s built-in image recognition models immediately scan the photo, identifying the type of defect, predicting severity, and proposing actions.',
      icon: Sparkles,
      color: 'bg-sky-600',
      badgeColor: 'bg-sky-50 border-sky-100 text-sky-600',
      mockGraphic: (
        <div className="relative w-full h-48 sm:h-56 bg-slate-900 rounded-xl p-4 flex flex-col justify-between overflow-hidden text-slate-100 font-mono text-xs">
          {/* Laser scan line overlay */}
          <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            className="absolute left-0 right-0 h-0.5 bg-sky-400 shadow-[0_0_8px_rgba(14,165,233,0.8)] z-10"
          />
          <div className="flex justify-between items-center text-[10px] text-sky-400 uppercase tracking-widest border-b border-slate-800 pb-2">
            <span>[AI CORE SCANNER]</span>
            <span className="animate-pulse">● RUNNING</span>
          </div>
          <div className="my-auto space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Target Type:</span>
              <span className="text-sky-300 font-bold">Water Leakage</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Confidence:</span>
              <span className="text-emerald-400 font-bold">98.4%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Est. Flow Waste:</span>
              <span className="text-rose-400 font-bold">~15L / hour</span>
            </div>
          </div>
          <div className="bg-slate-800/80 px-2 py-1.5 rounded text-[10px] text-emerald-300 border border-emerald-500/20 text-center uppercase tracking-wide">
            Automated Tagging Success
          </div>
        </div>
      )
    },
    {
      number: 3,
      title: 'Community Verification',
      description: 'Other members in your housing society or neighborhood receive the alert, allowing them to vouch, comment, or upvote to highlight urgent repairs.',
      icon: ShieldCheck,
      color: 'bg-sky-500',
      badgeColor: 'bg-sky-50 border-sky-100 text-sky-600',
      mockGraphic: (
        <div className="w-full h-48 sm:h-56 bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-600 border border-slate-200">SR</div>
            <div>
              <h5 className="text-xs font-bold text-slate-800">Siddharth Rao</h5>
              <p className="text-[10px] text-slate-400">Greenwood Society Secretary</p>
            </div>
          </div>
          <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 p-2.5 rounded-lg text-xs leading-relaxed">
            "I verified this leak on-site. It's near block B parking. I've contacted the local water board."
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-400">
            <span className="font-semibold text-emerald-600">✓ Voted & Verified</span>
            <span>+ 24 Upvotes</span>
          </div>
        </div>
      )
    },
    {
      number: 4,
      title: 'Resolution Tracking',
      description: 'Monitor repair progress transparently. From dispatching plumbers to finalizing reviews, our community dashboard ensures no water leak goes unresolved.',
      icon: CheckCircle2,
      color: 'bg-sky-600',
      badgeColor: 'bg-sky-50 border-sky-100 text-sky-600',
      mockGraphic: (
        <div className="w-full h-48 sm:h-56 bg-white rounded-xl p-4 flex flex-col justify-between border border-slate-200 shadow-xs">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-700">Issue ID: #AP-9034</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">RESOLVED</span>
          </div>
          <div className="space-y-2 py-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <span className="text-xs text-slate-600 font-medium">Repairs completed by plumber</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-600 font-medium">Verified by Society Council</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="text-[10px] text-slate-500">Completed in <strong>4 hours</strong>. Saved ~350 Liters!</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4"
            id="how-section-heading"
          >
            How it works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-sans text-slate-500 text-sm sm:text-base max-w-lg mx-auto"
            id="how-section-subheading"
          >
            A seamless, transparent loop bridging advanced technology with civic collaboration for modern water governance.
          </motion.p>
        </div>

        {/* Dynamic Stepper Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="how-it-works-stepper">
          
          {/* Stepper Steps (Left Side) */}
          <div className="lg:col-span-7 space-y-4" id="stepper-left-column">
            {steps.map((step) => {
              const Icon = step.icon;
              const isSelected = activeStep === step.number;
              
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  className={`group p-5 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-white border-sky-100 shadow-sm'
                      : 'bg-transparent border-transparent hover:bg-slate-100/50 hover:border-slate-200/30'
                  }`}
                  id={`step-item-${step.number}`}
                >
                  {/* Step Number Badge */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border font-bold text-sm shrink-0 transition-all duration-300 ${
                    isSelected 
                      ? step.color + ' text-white border-transparent shadow-sm' 
                      : 'bg-white border-slate-200 text-slate-400 group-hover:text-slate-600'
                  }`}>
                    {step.number}
                  </div>

                  {/* Step Content */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h3 className={`font-display font-bold text-base transition-colors ${
                        isSelected ? 'text-slate-900 font-bold' : 'text-slate-700 font-semibold'
                      }`}>
                        {step.title}
                      </h3>
                      {isSelected && (
                        <motion.span 
                          layoutId="activeStepSparkle"
                          className="w-1.5 h-1.5 rounded-full bg-sky-500" 
                        />
                      )}
                    </div>
                    <p className="font-sans text-slate-500 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stepper Graphic Preview (Right Side) */}
          <div className="lg:col-span-5 flex flex-col justify-center" id="stepper-right-column">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/85 shadow-xs overflow-hidden">
              <div className="absolute top-4 left-6 text-[10px] font-bold font-mono text-slate-400 tracking-wider uppercase mb-4 block">
                Visualizing Step {activeStep} of 4
              </div>
              
              {/* Animation Graphic Container */}
              <div className="mt-4" id="stepper-graphic-viewport">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {steps[activeStep - 1].mockGraphic}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Graphic Explainer Tag */}
              <div className="mt-5 text-center">
                <p className="font-sans text-slate-400 text-xs italic">
                  *Interactive simulation. Click steps on the left to navigate.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
