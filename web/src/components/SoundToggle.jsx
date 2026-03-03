
import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSoundContext } from '../contexts/SoundContext.jsx';

const SoundToggle = () => {
  const { isSoundEnabled, toggleSound } = useSoundContext();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleSound}
      className="p-2 rounded-full hover:bg-white/20 transition-colors text-white flex items-center justify-center"
      aria-label={isSoundEnabled ? "Mute sound" : "Unmute sound"}
      title={isSoundEnabled ? "Mute sound" : "Unmute sound"}
    >
      {isSoundEnabled ? (
        <Volume2 className="w-6 h-6" />
      ) : (
        <VolumeX className="w-6 h-6" />
      )}
    </motion.button>
  );
};

export default SoundToggle;
