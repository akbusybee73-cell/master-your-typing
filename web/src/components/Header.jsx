
import React from 'react';
import { motion } from 'framer-motion';
import { Keyboard } from 'lucide-react';
import SoundToggle from './SoundToggle.jsx';

const Header = ({ activeSection, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'practice', label: 'Practice' },
    { id: 'speed-test', label: 'Speed Tests' },
    { id: 'lessons', label: 'Lessons' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg border-b border-primary/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => onNavigate('home')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-inner">
                <Keyboard className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-bold text-white tracking-wide">
                TypeMaster
              </span>
            </motion.div>
            <div className="w-px h-8 bg-white/30 mx-2 hidden sm:block"></div>
            <SoundToggle />
          </div>

          <nav className="flex items-center gap-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-5 py-2 rounded-lg font-bold transition-all duration-300 ${
                  activeSection === item.id
                    ? 'bg-secondary text-white shadow-[0_0_15px_rgba(255,20,147,0.5)]'
                    : 'text-white/90 hover:bg-secondary hover:text-white hover:shadow-[0_0_15px_rgba(255,20,147,0.5)]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
