import React from 'react';
import { motion } from 'framer-motion';
import { Users, Eye, Share2, Mail } from 'lucide-react';

const stats = [
  { label: 'Subscribers', value: '50K+', icon: Users },
  { label: 'Monthly Views', value: '1.2M+', icon: Eye },
  { label: 'Engagement Rate', value: '8.5%', icon: Share2 },
];

export const BrandKit = () => {
  return (
    <section className="py-32 px-8 bg-surface/30 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-8">Partnerships</h2>
            <h3 className="text-5xl font-bold tracking-tighter mb-8">WORK WITH AR PAT</h3>
            <p className="text-textSecondary text-lg leading-relaxed mb-12">
              I collaborate with brands that value high-end visual storytelling and authentic audience connection. From tech reviews to travel campaigns, I bring a cinematic edge to every partnership.
            </p>
            
            <div className="grid grid-cols-3 gap-8 mb-12">
              {stats.map((stat, i) => (
                <div key={i}>
                  <stat.icon className="text-primary mb-4" size={24} />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-textSecondary">{stat.label}</p>
                </div>
              ))}
            </div>

            <button 
              className="bg-primary text-white px-10 py-5 rounded-full font-bold text-sm hover:scale-105 transition-transform flex items-center gap-3"
              data-cursor-expand
            >
              <Mail size={18} />
              DOWNLOAD MEDIA KIT
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-surface rounded-2xl border border-border flex items-center justify-center p-8 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
                {/* Placeholder for Brand Logos */}
                <div className="w-full h-full bg-white/5 rounded-lg animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
