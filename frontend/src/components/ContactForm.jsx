import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, User, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', service: 'Premium Home Shifting' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    setLoading(true);
    try {
      const response = await fetch('https://citymovers-backend.onrender.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', service: 'Premium Home Shifting' });
      }
    } catch (err) {
      console.error(err);
      alert("Backend server connection missing. (We will launch this next!)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="why-choose-us" className="py-28 bg-parchment relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="bg-white rounded-[36px] border border-stone-200/80 shadow-3xl overflow-hidden grid md:grid-cols-12">
          
        
          <div className="md:col-span-5 bg-gradient-to-br from-sapphire to-slateBlue p-10 text-parchment flex flex-col justify-between relative">
            <div className="space-y-6">
              <div className="p-3 bg-white/10 rounded-2xl w-fit backdrop-blur-md text-desertGold">
                <Sparkles size={22} />
              </div>
              <h3 className="text-3xl font-black text-white tracking-tight leading-tight">Secure Your Delivery Window</h3>
              <p className="text-sm text-stone-300 font-medium leading-relaxed">
                Provide basic parameters and our custom route logic will build an instant, non-binding moving estimate for you.
              </p>
            </div>
            
            <div className="mt-12 space-y-3 border-t border-white/10 pt-6 text-xs font-bold text-stone-400 tracking-wider uppercase">
              <div className="flex items-center gap-2 text-desertGold">✓ Assured Response In 10 Mins</div>
              <div>✓ Fixed Quotes, Zero Hidden Additions</div>
            </div>
          </div>

       
          <div className="md:col-span-7 p-10 lg:p-12">
            {submitted ? (
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-16 space-y-5">
                <div className="inline-flex p-4 bg-emerald-50 text-emerald-600 rounded-full shadow-inner">
                  <CheckCircle2 size={40} className="stroke-[2.5]" />
                </div>
                <h4 className="text-3xl font-black text-sapphire tracking-tight">Calculation Queued</h4>
                <p className="text-stone-600 font-medium text-sm max-w-xs mx-auto">
                  A Route Architecture expert will call your phone shortly with final itemization metrics.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-stone-700 uppercase tracking-widest mb-2.5">Your Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 text-stone-400" size={18} />
                    <input 
                      type="text" required value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g., Jane Doe"
                      className="w-full bg-stone-50/80 border border-stone-200 rounded-xl py-4 pl-12 pr-4 text-sapphire font-bold placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-desertGold focus:bg-white transition-all text-sm shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-stone-700 uppercase tracking-widest mb-2.5">Active Phone Number</label>
                  <div className="relative">
                    <PhoneCall className="absolute left-4 top-4 text-stone-400" size={18} />
                    <input 
                      type="tel" required value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="e.g., 98765 43210"
                      className="w-full bg-stone-50/80 border border-stone-200 rounded-xl py-4 pl-12 pr-4 text-sapphire font-bold placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-desertGold focus:bg-white transition-all text-sm shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-stone-700 uppercase tracking-widest mb-2.5">Select Logistics Suite</label>
                  <div className="relative">
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-stone-50/80 border border-stone-200 rounded-xl py-4 px-4 text-sapphire font-bold focus:outline-none focus:ring-2 focus:ring-desertGold focus:bg-white transition-all text-sm cursor-pointer appearance-none shadow-inner"
                    >
                      <option>Premium Home Shifting</option>
                      <option>Elite Office Systems</option>
                      <option>Inter-City Fleet Logistics</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-4.5 text-stone-500 pointer-events-none" size={18} />
                  </div>
                </div>

                <button 
                  type="submit" disabled={loading}
                  className="w-full bg-desertGold text-sapphire hover:bg-sapphire hover:text-parchment font-black py-4.5 rounded-xl shadow-xl shadow-desertGold/10 transition-all duration-300 transform hover:-translate-y-0.5 mt-4 text-sm tracking-wider uppercase"
                >
                  {loading ? 'Processing Parameters...' : 'Calculate Journey Metrics'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}