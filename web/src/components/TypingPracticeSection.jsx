
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, TrendingUp, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TypingInput from '@/components/TypingInput.jsx';
import { useTypingTest } from '@/hooks/useTypingTest.js';

const practiceTexts = [
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.",
  "Practice makes perfect. The more you type, the faster and more accurate you will become.",
  "Typing is an essential skill in the modern world. It helps you communicate faster and more efficiently.",
  "Focus on accuracy first, then speed will follow naturally. Don't rush through the exercises.",
  "Keep your fingers on the home row keys. This is the foundation of touch typing technique.",
  "Regular practice sessions are more effective than occasional long sessions. Consistency is key.",
];

const TypingPracticeSection = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const currentText = practiceTexts[currentTextIndex];
  
  const {
    typedText,
    isActive,
    wpm,
    accuracy,
    handleCharacter,
    handleBackspace,
    resetTest,
  } = useTypingTest(currentText);

  const getNewText = () => {
    const newIndex = Math.floor(Math.random() * practiceTexts.length);
    setCurrentTextIndex(newIndex);
    resetTest();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto"
    >
      <div className="text-center mb-12">
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-5xl font-black text-foreground mb-4 tracking-tight"
        >
          Typing Practice
        </motion.h1>
        <p className="text-xl text-foreground/70 font-medium">
          Practice your typing skills with real-time feedback
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-b-4 border-highlight"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-highlight/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-highlight" />
            </div>
            <span className="text-foreground/60 font-bold uppercase tracking-wider text-sm">Speed</span>
          </div>
          <p className="text-4xl font-black text-foreground">{wpm} <span className="text-xl text-foreground/40">WPM</span></p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-b-4 border-success"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-success" />
            </div>
            <span className="text-foreground/60 font-bold uppercase tracking-wider text-sm">Accuracy</span>
          </div>
          <p className="text-4xl font-black text-foreground">{accuracy} <span className="text-xl text-foreground/40">%</span></p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-b-4 border-primary"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
              <span className="text-primary font-black text-xl">Aa</span>
            </div>
            <span className="text-foreground/60 font-bold uppercase tracking-wider text-sm">Characters</span>
          </div>
          <p className="text-4xl font-black text-foreground">{typedText.length}</p>
        </motion.div>
      </div>

      <TypingInput
        targetText={currentText}
        typedText={typedText}
        onCharacter={handleCharacter}
        onBackspace={handleBackspace}
        isActive={isActive || typedText.length > 0}
      />

      <div className="flex gap-4 justify-center mt-10">
        <Button
          onClick={getNewText}
          size="lg"
          className="bg-primary hover:bg-secondary text-white px-8 py-6 text-lg font-bold shadow-[0_0_15px_rgba(0,128,255,0.4)] hover:shadow-[0_0_20px_rgba(255,20,147,0.6)] transition-all"
        >
          <RefreshCw className="w-6 h-6 mr-2" />
          New Text
        </Button>
        <Button
          onClick={resetTest}
          size="lg"
          variant="outline"
          className="px-8 py-6 text-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
        >
          Reset
        </Button>
      </div>
    </motion.div>
  );
};

export default TypingPracticeSection;
