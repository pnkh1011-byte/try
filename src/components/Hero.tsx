import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Background Video Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img 
          src="https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
          alt="AR Pat Cinematic"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Subtle Gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20" />
      </div>

      <div className="relative z-30 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-primary text-xs font-bold tracking-[0.5em] uppercase mb-6 block">
            Digital Creator & Cinematic Storyteller
          </span>
          <h1 className="text-6xl md:text-[10rem] font-bold tracking-tighter leading-[0.8] mb-8">
            AR PAT<br />
            <span className="italic font-serif text-primary">STUDIOS</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
            <a 
              href="https://www.youtube.com/@ar.pat_" 
              target="_blank"
              className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-primary hover:text-white transition-all duration-300"
              data-cursor-expand
            >
              <Youtube size={20} />
              SUBSCRIBE ON YOUTUBE
            </a>
            <a 
              href="#work"
              className="flex items-center gap-3 border border-white/20 px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 transition-all duration-300"
              data-cursor-expand
            >
              VIEW LATEST FILMS
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-8 hidden md:block"
      >
        <p className="text-[10px] tracking-[0.3em] uppercase text-textSecondary rotate-90 origin-left translate-y-full">
          Scroll to explore
        </p>
      </motion.div>
    </section>
  );
};
