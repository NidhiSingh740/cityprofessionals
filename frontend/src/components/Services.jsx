import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, PackageOpen, ArrowRight } from 'lucide-react';

const coreServices = [
  {
    icon: <Home size={26} />,
    title: "Premium Home Shifting",
    desc: "Plush padding setups engineered specifically for designer furniture, dynamic kitchenware, and fine art relocation vectors."
  },
  {
    icon: <Building2 size={26} />,
    title: "Elite Office Systems",
    desc: "Systematic cataloging logic for workplace migrations. Safe hardware server arrays transit, mapped out cleanly to prevent down-time."
  },
  {
    icon: <PackageOpen size={26} />,
    title: "Inter-City Fleet Logistics",
    desc: "Weatherproofed sealed containers running precision long-distance routes with constant real-time coordination tracking checkpoints."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        

        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-4xl font-black text-sapphire tracking-tight sm:text-5xl">
            Our Bespoke Shifting Suites
          </h2>
          <div className="w-16 h-1 bg-desertGold mx-auto rounded-full"></div>
          <p className="text-stone-600 font-medium text-lg max-w-2xl mx-auto">
            We don't just dump boxes into trucks. Every single item gets white-glove packaging engineered for high safety.
          </p>
        </div>

    
        <div className="grid md:grid-cols-3 gap-10">
          {coreServices.map((srv, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-parchment p-8 rounded-[28px] border border-stone-200/60 shadow-md hover:shadow-2xl hover:border-desertGold/40 transition-all duration-300 flex flex-col group justify-between"
            >
              <div>
  
                <div className="p-4 bg-sapphire text-desertGold rounded-2xl w-fit shadow-lg shadow-sapphire/10 group-hover:bg-desertGold group-hover:text-sapphire transition-colors duration-300">
                  {srv.icon}
                </div>
                <h3 className="text-2xl font-black text-sapphire mt-8 mb-4 tracking-tight">
                  {srv.title}
                </h3>
                <p className="text-stone-600 text-sm font-medium leading-relaxed">
                  {srv.desc}
                </p>
              </div>
              
              <div className="pt-6 flex items-center gap-2 text-sm font-bold text-sapphire group-hover:text-desertGold transition-colors cursor-pointer mt-6">
                Learn Route Matrices
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}