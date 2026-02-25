import React from 'react';
import { motion } from 'framer-motion';

const reels = [
  { id: 1, url: "https://images.pexels.com/photos/3536236/pexels-photo-3536236.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 2, url: "https://images.pexels.com/photos/3536233/pexels-photo-3536233.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 3, url: "https://images.pexels.com/photos/3536235/pexels-photo-3536235.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: 4, url: "https://images.pexels.com/photos/3536234/pexels-photo-3536234.jpeg?auto=compress&cs=tinysrgb&w=600" },
];

export const VerticalReels = () => {
  return (
    <section className="py-32 bg-surface/20">
      <div className="px-8 mb-16">
        <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">Social Content</h2>
        <h3 className="text-5xl font-bold tracking-tighter">VERTICAL REELS</h3>
      </div>
      
      <div className="flex gap-6 overflow-x-auto px-8 pb-8 no-scrollbar">
        {reels.map((reel, index) => (
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex-none w-[300px] aspect-[9/16] rounded-3xl overflow-hidden bg-surface relative group"
            data-cursor-expand
          >
            <img 
              src={reel.url} 
              alt="Reel" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center backdrop-blur-sm">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
