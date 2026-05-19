import React, { useState } from 'react';
import { Menu, X, Truck, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-parchment/70 backdrop-blur-xl border-b border-stone-200/40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-22">
          
  
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="p-2.5 bg-gradient-to-br from-sapphire to-slateBlue text-desertGold rounded-2xl shadow-xl shadow-sapphire/10 group-hover:scale-105 transition-transform">
              <Truck size={24} className="stroke-[2.2]" />
            </div>
            <span className="text-2xl font-black tracking-tight text-sapphire">
              City<span className="text-desertGold font-medium">Movers</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Services', 'Why Choose Us', 'Reviews'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-stone-600 hover:text-sapphire font-semibold tracking-wide text-sm transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-desertGold after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-104 hover:after:origin-bottom-left"
              >
                {link}
              </a>
            ))}
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-sapphire text-parchment px-6 py-3 rounded-xl font-bold tracking-wide text-sm shadow-xl shadow-sapphire/20 hover:bg-desertGold hover:text-sapphire transition-all transform hover:-translate-y-0.5"
            >
              Get Free Quote
              <ArrowRight size={16} />
            </a>
          </div>

        
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-sapphire focus:outline-none">
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

  
      {isOpen && (
        <div className="md:hidden bg-parchment/95 backdrop-blur-2xl border-b border-stone-200 px-6 pt-4 pb-8 space-y-4 shadow-2xl">
          {['Services', 'Why Choose Us', 'Reviews'].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
              onClick={() => setIsOpen(false)} 
              className="block text-stone-700 font-bold text-lg py-2"
            >
              {link}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)} 
            className="block text-center bg-sapphire text-parchment px-4 py-4 rounded-xl font-bold shadow-lg"
          >
            Get Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}