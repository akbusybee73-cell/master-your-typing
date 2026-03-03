
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '../hooks/useSound.js';

const TypingInput = ({ targetText, typedText, onCharacter, onBackspace, isActive, showCursor = true }) => {
  const inputRef = useRef(null);
  const { playCorrectSound, playIncorrectSound } = useSound();

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  const handleKeyDown = (e) => {
    if (!isActive) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      onBackspace();
    } else if (e.key.length === 1) {
      e.preventDefault();
      
      // Check correctness for sound feedback
      const currentIndex = typedText.length;
      if (currentIndex < targetText.length) {
        if (e.key === targetText[currentIndex]) {
          playCorrectSound();
        } else {
          playIncorrectSound();
        }
      }
      
      onCharacter(e.key);
    }
  };

  const renderCharacters = () => {
    return targetText.split('').map((char, index) => {
      let className = 'text-2xl font-mono transition-all duration-150 ';
      
      if (index < typedText.length) {
        // Character has been typed
        if (typedText[index] === char) {
          className += 'text-success bg-success/10 rounded px-0.5 shadow-[0_0_10px_rgba(57,255,20,0.2)]';
        } else {
          className += 'text-error bg-error/10 rounded px-0.5 shadow-[0_0_10px_rgba(255,20,147,0.2)]';
        }
      } else if (index === typedText.length && showCursor) {
        // Current cursor position
        className += 'text-foreground bg-highlight/30 rounded px-0.5 animate-pulse border-b-2 border-highlight';
      } else {
        // Not yet typed
        className += 'text-muted-foreground';
      }

      return (
        <span key={index} className={className}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      );
    });
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        className="absolute opacity-0 pointer-events-none"
        onKeyDown={handleKeyDown}
        autoFocus
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-2 border-primary/10 cursor-text hover:border-primary/30 transition-colors"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="text-left leading-relaxed break-words whitespace-pre-wrap">
          {renderCharacters()}
        </div>
      </motion.div>
      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-dashed border-primary/30">
          <p className="text-primary font-bold text-xl tracking-wide bg-white px-6 py-3 rounded-full shadow-lg">
            Click to start typing...
          </p>
        </div>
      )}
    </div>
  );
};

export default TypingInput;
