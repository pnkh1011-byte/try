import React from 'react';

export const Footer = () => {
  return (
    <footer id="contact" className="py-20 px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div>
          <h2 className="text-4xl font-bold tracking-tighter mb-4">LET'S CREATE.</h2>
          <a 
            href="mailto:hello@cozfilms.com" 
            className="text-primary text-xl hover:underline underline-offset-8"
            data-cursor-expand
          >
            hello@cozfilms.com
          </a>
        </div>
        
        <div className="flex gap-8 text-xs font-bold tracking-widest uppercase">
          <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          <a href="#" className="hover:text-primary transition-colors">Vimeo</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
        </div>

        <div className="text-[10px] text-textSecondary tracking-widest uppercase">
          © 2025 COZ FILMS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};
