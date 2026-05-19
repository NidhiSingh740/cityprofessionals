import React from 'react';
import { Truck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sapphire text-stone-400 py-14 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-desertGold text-sapphire rounded-xl">
            <Truck size={20} className="stroke-[2.5]" />
          </div>
          <span className="text-white text-xl font-black tracking-tight">
            City<span className="text-desertGold font-medium">Movers</span>
          </span>
        </div>
        <p className="text-xs font-medium text-stone-500 text-center sm:text-right max-w-md leading-relaxed">
          © {new Date().getFullYear()} CityMovers Logistics International. Form structures meet full accessibility standards.
        </p>
      </div>
    </footer>
  );
}