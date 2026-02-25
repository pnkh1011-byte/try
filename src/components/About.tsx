import React from 'react';
import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-32 px-8 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-8">The Vision</h2>
          <h3 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-8">
            TELLING STORIES THAT <span className="italic font-serif text-primary">MATTER</span>.
          </h3>
          <p className="text-textSecondary text-lg leading-relaxed mb-8">
            Based in London, working globally. I specialize in creating cinematic experiences that bridge the gap between brand identity and human emotion. With over 8 years of experience in cinematography and post-production, I bring a unique visual language to every project.
          </p>
          <div className="flex gap-12">
            <div>
              <p className="text-3xl font-bold text-primary">150+</p>
              <p className="text-xs uppercase tracking-widest text-textSecondary">Projects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">12</p>
              <p className="text-xs uppercase tracking-widest text-textSecondary">Awards</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-square rounded-full overflow-hidden border border-border p-4"
        >
          <img 
            src="https://images.pexels.com/photos/210661/pexels-photo-210661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="About Me"
            className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>
      </div>
    </section>
  );
};
