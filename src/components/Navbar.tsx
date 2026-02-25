import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navItems = [
    { name: 'Work', path: '/#work' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-8 flex justify-between items-center mix-blend-difference"
    >
      <Link to="/" className="text-2xl font-bold tracking-tighter" data-cursor-expand>
        COZ<span className="text-primary">.</span>FILMS
      </Link>
      
      <div className="hidden md:flex gap-12 text-[10px] font-bold tracking-[0.2em] uppercase">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            to={item.path}
            className="hover:text-primary transition-colors duration-300 relative group"
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
          </Link>
        ))}
      </div>

      <button className="md:hidden text-xs font-bold tracking-widest uppercase">
        Menu
      </button>
    </motion.nav>
  );
};
