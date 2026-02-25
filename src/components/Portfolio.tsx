import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const featuredVideos = [
  {
    id: "video1",
    title: "The Art of Visual Storytelling",
    category: "Cinematic Vlog",
    thumbnail: "https://images.pexels.com/photos/2529172/pexels-photo-2529172.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    embedId: "dQw4w9WgXcQ" // Replace with actual AR Pat Video IDs
  },
  {
    id: "video2",
    title: "Japan: A Cinematic Journey",
    category: "Travel Film",
    thumbnail: "https://images.pexels.com/photos/1640497/pexels-photo-1640497.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    embedId: "dQw4w9WgXcQ"
  },
  {
    id: "video3",
    title: "My Creative Process 2025",
    category: "Behind The Scenes",
    thumbnail: "https://images.pexels.com/photos/175658/pexels-photo-175658.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    embedId: "dQw4w9WgXcQ"
  },
  {
    id: "video4",
    title: "Urban Exploration",
    category: "Short Film",
    thumbnail: "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    embedId: "dQw4w9WgXcQ"
  }
];

export const Portfolio = () => {
  return (
    <section id="work" className="py-32 px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4">Featured Content</h2>
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter">LATEST FILMS</h3>
          </div>
          <div className="text-right">
            <p className="text-textSecondary max-w-xs text-sm leading-relaxed mb-4">
              High-production storytelling focused on travel, tech, and the creative lifestyle.
            </p>
            <a href="https://youtube.com/@ar.pat_" className="text-primary text-xs font-bold tracking-widest uppercase hover:line-through">
              View All Videos →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {featuredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative"
              data-cursor-expand
            >
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-surface mb-6">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                    <Play fill="white" size={32} className="ml-1" />
                  </div>
                </div>
              </div>
              <div>
                <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-2">{video.category}</p>
                <h4 className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">{video.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
