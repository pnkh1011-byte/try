import React from 'react';
import { motion } from 'framer-motion';

const posts = [
  {
    title: "The Art of Color Grading",
    date: "March 15, 2024",
    excerpt: "How to use color to evoke specific emotions in your audience...",
    image: "https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    title: "Choosing the Right Lens",
    date: "March 10, 2024",
    excerpt: "A deep dive into focal lengths and their narrative impact...",
    image: "https://images.pexels.com/photos/3602258/pexels-photo-3602258.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

export const Blog = () => {
  return (
    <section className="pt-40 pb-32 px-8 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h1 className="text-7xl font-bold tracking-tighter mb-6">INSIGHTS</h1>
          <p className="text-textSecondary text-xl max-w-2xl">
            Thoughts on cinematography, technology, and the creative process.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
              data-cursor-expand
            >
              <div className="aspect-video overflow-hidden rounded-2xl mb-6 bg-surface">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="text-primary text-xs font-bold tracking-widest uppercase mb-3">{post.date}</p>
              <h2 className="text-3xl font-bold tracking-tight mb-4 group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <p className="text-textSecondary leading-relaxed">
                {post.excerpt}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
