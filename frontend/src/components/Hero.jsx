import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, ArrowUpRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-36 pb-24 hero-glow relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
         
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-200/60 shadow-sm">
              <Sparkles size={14} className="text-desertGold fill-desertGold" />
              The Gold Standard of Packing & Moving
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-black text-sapphire tracking-tight leading-[1.1]">
              Relocating Made <br />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-sapphire via-slateBlue to-desertGold">
                Beautifully Effortless.
              </span>
            </h1>
            
            <p className="text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Ditch the chaos. Whether it's your delicate glass heirlooms or complex multi-floor office stations, we wrap, bundle, and transition your space with elite care.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-3 bg-desertGold text-sapphire font-black px-8 py-4 rounded-2xl shadow-2xl shadow-desertGold/30 hover:bg-sapphire hover:text-parchment transition-all transform hover:-translate-y-1"
              >
                Estimate Your Route
                <ArrowUpRight size={20} />
              </a>
              <div className="inline-flex items-center justify-center gap-3 text-stone-700 font-bold bg-white/60 backdrop-blur-md px-6 py-4 rounded-2xl border border-stone-200/40 shadow-sm">
                <ShieldCheck className="text-emerald-600" size={22} />
                Full Insurance Protection Included
              </div>
            </div>
          </motion.div>

        
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
   
            <div className="absolute -inset-4 bg-gradient-to-tr from-desertGold/20 to-transparent rounded-[40px] blur-2xl -z-10 animate-pulse"></div>
            
            <div className="relative p-4 bg-white rounded-[32px] shadow-3xl border border-stone-200/50 max-w-md">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                alt="Elite Architecture House Shifting" 
                className="rounded-[24px] w-full h-[420px] object-cover object-center"
              />
              
              <div className="absolute -bottom-6 -left-8 bg-sapphire text-parchment p-5 rounded-2xl shadow-2xl border border-white/10 hidden sm:flex items-center gap-4">
                <div className="p-3 bg-desertGold/10 text-desertGold rounded-xl">
                  <CheckCircle size={24} className="stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-2xl font-black text-desertGold tracking-tight">100%</div>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wide">Stress-Free Guarantee</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}