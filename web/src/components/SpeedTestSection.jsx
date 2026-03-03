
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TypingInput from '@/components/TypingInput.jsx';
import ResultsDashboard from '@/components/ResultsDashboard.jsx';
import { useTypingTest } from '@/hooks/useTypingTest.js';

const testTexts = [
  "The art of typing quickly and accurately is a valuable skill that can significantly improve your productivity. Whether you're writing emails, coding, or creating documents, faster typing means more time for other important tasks. Practice regularly and focus on maintaining good form.",
  "In today's digital age, efficient typing is more important than ever. From professional communication to creative writing, the ability to translate thoughts into text quickly can make a real difference. Remember that accuracy is just as important as speed, so take your time to build both skills together.",
  "Touch typing is a method where you use muscle memory to find keys without looking at the keyboard. This technique allows you to type faster and with fewer errors. Start by learning the home row position and gradually expand to other keys. With consistent practice, you'll see remarkable improvement.",
];

const SpeedTestSection = () => {
  const [mode, setMode] = useState(30); // 30 or 60 seconds
  const [showResults, setShowResults] = useState(false);
  const [currentTextIndex] = useState(Math.floor(Math.random() * testTexts.length));
  const currentText = testTexts[currentTextIndex];

  const {
    typedText,
    isActive,
    timeLeft,
    wpm,
    accuracy,
    handleCharacter,
    handleBackspace,
    startTest,
    resetTest,
  } = useTypingTest(currentText, mode);

  const handleStart = () => {
    setShowResults(false);
    startTest();
  };

  const handleRetake = () => {
    setShowResults(false);
    resetTest();
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setShowResults(false);
    resetTest();
  };

  // Show results when time runs out
  React.useEffect(() => {
    if (timeLeft === 0 && !showResults) {
      setShowResults(true);
    }
  }, [timeLeft, showResults]);

  if (showResults) {
    return (
      <ResultsDashboard
        wpm={wpm}
        accuracy={accuracy}
        totalChars={typedText.length}
        onRetake={handleRetake}
        onHome={() => window.location.reload()}
      />
    );
  }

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
          Speed Test
        </motion.h1>
        <p className="text-xl text-foreground/70 font-medium">
          Test your typing speed and accuracy
        </p>
      </div>

      <div className="flex gap-4 justify-center mb-10">
        <Button
          onClick={() => handleModeChange(30)}
          variant={mode === 30 ? 'default' : 'outline'}
          className={`px-8 py-6 text-lg font-bold transition-all ${
            mode === 30 
              ? 'bg-primary hover:bg-secondary text-white shadow-[0_0_15px_rgba(0,128,255,0.4)]' 
              : 'border-2 border-primary text-primary hover:bg-primary/10'
          }`}
        >
          <Clock className="w-6 h-6 mr-2" />
          30 Seconds
        </Button>
        <Button
          onClick={() => handleModeChange(60)}
          variant={mode === 60 ? 'default' : 'outline'}
          className={`px-8 py-6 text-lg font-bold transition-all ${
            mode === 60 
              ? 'bg-primary hover:bg-secondary text-white shadow-[0_0_15px_rgba(0,128,255,0.4)]' 
              : 'border-2 border-primary text-primary hover:bg-primary/10'
          }`}
        >
          <Clock className="w-6 h-6 mr-2" />
          1 Minute
        </Button>
      </div>

      {isActive && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-10"
        >
          <div className="inline-block bg-white rounded-2xl px-10 py-5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-4 border-highlight">
            <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm mb-1">Time Remaining</p>
            <p className="text-6xl font-black text-highlight drop-shadow-sm">{timeLeft}s</p>
          </div>
        </motion.div>
      )}

      <div className="mb-10">
        <TypingInput
          targetText={currentText}
          typedText={typedText}
          onCharacter={handleCharacter}
          onBackspace={handleBackspace}
          isActive={isActive}
        />
      </div>

      {isActive && (
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-l-4 border-primary">
            <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm mb-2">Current Speed</p>
            <p className="text-4xl font-black text-foreground">{wpm} <span className="text-xl text-foreground/40">WPM</span></p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-l-4 border-success">
            <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm mb-2">Accuracy</p>
            <p className="text-4xl font-black text-foreground">{accuracy} <span className="text-xl text-foreground/40">%</span></p>
          </div>
        </div>
      )}

      {!isActive && (
        <div className="flex gap-4 justify-center">
          <Button
            onClick={handleStart}
            size="lg"
            className="bg-primary hover:bg-secondary text-white px-10 py-8 text-xl font-black shadow-[0_0_20px_rgba(0,128,255,0.5)] hover:shadow-[0_0_25px_rgba(255,20,147,0.7)] transition-all rounded-2xl"
          >
            <Play className="w-8 h-8 mr-3" />
            Start Test
          </Button>
          {typedText.length > 0 && (
            <Button
              onClick={resetTest}
              size="lg"
              variant="outline"
              className="px-8 py-8 text-xl font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-2xl"
            >
              <RotateCcw className="w-6 h-6 mr-2" />
              Reset
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default SpeedTestSection;
