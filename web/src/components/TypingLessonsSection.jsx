
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Lock, CheckCircle, Clock, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import TypingInput from '@/components/TypingInput.jsx';
import { useTypingTest } from '@/hooks/useTypingTest.js';

const lessons = [
  {
    id: 1,
    title: 'Home Row Keys',
    description: 'Master the foundation: A S D F J K L ;',
    exercises: [
      'asdf jkl; asdf jkl; asdf jkl;',
      'aaa sss ddd fff jjj kkk lll ;;;',
      'sad lad fad jak lak sak',
      'fall jass lass dass fall jass',
    ],
    locked: false,
  },
  {
    id: 2,
    title: 'Top Row',
    description: 'Learn the upper keys: Q W E R T Y U I O P',
    exercises: [
      'qwer tyui op qwer tyui op',
      'qqq www eee rrr ttt yyy uuu iii ooo ppp',
      'quit port type wire your',
      'query power tower write your',
    ],
    locked: false,
  },
  {
    id: 3,
    title: 'Bottom Row',
    description: 'Practice lower keys: Z X C V B N M',
    exercises: [
      'zxcv bnm zxcv bnm zxcv bnm',
      'zzz xxx ccc vvv bbb nnn mmm',
      'zoom cave bank name',
      'zebra mixer cabin venom',
    ],
    locked: false,
  },
  {
    id: 4,
    title: 'Number Keys',
    description: 'Master the number row: 1 2 3 4 5 6 7 8 9 0',
    exercises: [
      '123 456 789 0 123 456 789 0',
      '111 222 333 444 555 666 777 888 999 000',
      'call 555-1234 for help',
      'year 2024 month 12 day 31',
    ],
    locked: true,
  },
  {
    id: 5,
    title: 'Special Characters',
    description: 'Learn symbols: ! @ # $ % ^ & * ( )',
    exercises: [
      '!@# $%^ &*( ) !@# $%^ &*( )',
      'email@domain.com $100 50%',
      'use #hashtag for @mention',
      'cost: $50 (discount 20%)',
    ],
    locked: true,
  },
  {
    id: 6,
    title: 'Full Sentences',
    description: 'Practice complete sentences and paragraphs',
    exercises: [
      'The quick brown fox jumps over the lazy dog.',
      'Practice makes perfect when you type every day.',
      'Touch typing improves your speed and accuracy.',
      'Keep your fingers on the home row for best results.',
    ],
    locked: true,
  },
];

const TypingLessonsSection = () => {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [exerciseTime] = useState(60);

  const currentText = selectedLesson ? selectedLesson.exercises[currentExercise] : '';

  const {
    typedText,
    isActive,
    timeLeft,
    wpm,
    accuracy,
    handleCharacter,
    handleBackspace,
    resetTest,
  } = useTypingTest(currentText, timerEnabled ? exerciseTime : null);

  const handleLessonSelect = (lesson) => {
    if (lesson.locked) return;
    setSelectedLesson(lesson);
    setCurrentExercise(0);
    resetTest();
  };

  const handleNextExercise = () => {
    if (currentExercise < selectedLesson.exercises.length - 1) {
      setCurrentExercise(prev => prev + 1);
      resetTest();
    } else {
      // Mark lesson as completed
      if (!completedLessons.includes(selectedLesson.id)) {
        setCompletedLessons(prev => [...prev, selectedLesson.id]);
      }
      setSelectedLesson(null);
      setCurrentExercise(0);
    }
  };

  const handleBackToLessons = () => {
    setSelectedLesson(null);
    setCurrentExercise(0);
    resetTest();
  };

  const isExerciseComplete = typedText.length === currentText.length && currentText.length > 0;

  if (selectedLesson) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto"
      >
        <div className="mb-8">
          <Button
            onClick={handleBackToLessons}
            variant="outline"
            className="mb-6 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold"
          >
            ← Back to Lessons
          </Button>
          <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <div>
              <h2 className="text-3xl font-black text-foreground mb-2">{selectedLesson.title}</h2>
              <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm">
                Exercise {currentExercise + 1} of {selectedLesson.exercises.length}
              </p>
            </div>
            <div className="flex items-center gap-4 bg-muted p-3 rounded-xl">
              <Label htmlFor="timer-toggle" className="text-foreground font-bold cursor-pointer">Timer</Label>
              <Switch
                id="timer-toggle"
                checked={timerEnabled}
                onCheckedChange={setTimerEnabled}
                className="data-[state=checked]:bg-primary"
              />
            </div>
          </div>
        </div>

        {timerEnabled && isActive && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mb-8"
          >
            <div className="inline-block bg-white rounded-2xl px-8 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-4 border-highlight">
              <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm mb-1">Time Remaining</p>
              <p className="text-4xl font-black text-highlight">{timeLeft}s</p>
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-l-4 border-primary">
            <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm mb-2">Speed</p>
            <p className="text-3xl font-black text-foreground">{wpm} <span className="text-lg text-foreground/40">WPM</span></p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-l-4 border-success">
            <p className="text-foreground/60 font-bold uppercase tracking-wider text-sm mb-2">Accuracy</p>
            <p className="text-3xl font-black text-foreground">{accuracy} <span className="text-lg text-foreground/40">%</span></p>
          </div>
        </div>

        <TypingInput
          targetText={currentText}
          typedText={typedText}
          onCharacter={handleCharacter}
          onBackspace={handleBackspace}
          isActive={isActive || typedText.length > 0}
        />

        <div className="flex gap-4 justify-center mt-10">
          {isExerciseComplete && (
            <Button
              onClick={handleNextExercise}
              size="lg"
              className="bg-success hover:bg-success/80 text-foreground px-10 py-6 text-lg font-black shadow-[0_0_15px_rgba(57,255,20,0.5)] transition-all"
            >
              {currentExercise < selectedLesson.exercises.length - 1 ? 'Next Exercise' : 'Complete Lesson'}
            </Button>
          )}
          <Button
            onClick={resetTest}
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
          >
            <RotateCcw className="w-6 h-6 mr-2" />
            Reset
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <div className="text-center mb-12">
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-5xl font-black text-foreground mb-4 tracking-tight"
        >
          Typing Lessons
        </motion.h1>
        <p className="text-xl text-foreground/70 font-medium">
          Structured lessons to improve your typing skills
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lessons.map((lesson, index) => {
          const isCompleted = completedLessons.includes(lesson.id);
          const isLocked = lesson.locked;

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleLessonSelect(lesson)}
              className={`bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-4 transition-all ${
                isLocked
                  ? 'border-error/20 opacity-70 cursor-not-allowed bg-muted/50'
                  : isCompleted
                  ? 'border-success cursor-pointer hover:shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:-translate-y-1'
                  : 'border-highlight cursor-pointer hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:-translate-y-1'
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${
                  isLocked ? 'bg-error/10' : isCompleted ? 'bg-success/20' : 'bg-highlight/20'
                }`}>
                  {isLocked ? (
                    <Lock className="w-7 h-7 text-error" />
                  ) : isCompleted ? (
                    <CheckCircle className="w-7 h-7 text-success" />
                  ) : (
                    <BookOpen className="w-7 h-7 text-highlight" />
                  )}
                </div>
                {isCompleted && (
                  <span className="bg-success text-foreground text-xs font-black uppercase tracking-wider px-4 py-2 rounded-full shadow-sm">
                    Completed
                  </span>
                )}
                {isLocked && (
                  <span className="bg-error text-white text-xs font-black uppercase tracking-wider px-4 py-2 rounded-full shadow-sm">
                    Locked
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-black text-foreground mb-3">{lesson.title}</h3>
              <p className="text-foreground/70 font-medium mb-6 leading-relaxed">{lesson.description}</p>
              <div className="flex items-center gap-2 text-sm font-bold text-foreground/50 uppercase tracking-wider">
                <BookOpen className="w-5 h-5" />
                <span>{lesson.exercises.length} exercises</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default TypingLessonsSection;
