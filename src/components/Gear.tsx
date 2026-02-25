import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Video, Mic, Laptop } from 'lucide-react';

const gearItems = [
  { name: 'Main Camera', model: 'Sony A7S III', icon: Camera },
  { name: 'Lenses', model: '35mm f/1.4 GM', icon: Video },
  { name: 'Audio', model: 'Sennheiser MKH 416', icon: Mic },
  { name: 'Editing', model: 'MacBook Pro M3 Max', icon: Laptop },
];

export const Gear = () => {
  return (
    <section className="py-32 px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">The Setup</h2>
          <h3 className="text-5xl font-bold tracking-tighter">WHAT I USE</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gearItems.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-surface border border-border hover:border-primary/50 transition-all group"
              data-cursor-expand
            >
              <item.icon className="text-primary mb-6 group-hover:scale-110 transition-transform" size={32} />
              <h4 className="text-xs font-bold tracking-widest text-textSecondary uppercase mb-2">{item.name}</h4>
              <p className="text-xl font-bold">{item.model}</p>
              <div className="mt-6 pt-6 border-t border-border">
                <span className="text-[10px] font-bold text-primary tracking-widest uppercase">View on Amazon →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
