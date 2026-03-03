
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Zap, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ResultsDashboard = ({ wpm, accuracy, totalChars, onRetake, onHome }) => {
  const getPerformanceMessage = () => {
    if (wpm >= 60 && accuracy >= 95) return { text: 'Outstanding! 🎉', color: 'text-success' };
    if (wpm >= 40 && accuracy >= 90) return { text: 'Great job! 👏', color: 'text-primary' };
    if (wpm >= 25 && accuracy >= 85) return { text: 'Good progress! 💪', color: 'text-highlight' };
    return { text: 'Keep practicing! 🚀', color: 'text-error' };
  };

  const performance = getPerformanceMessage();

  const stats = [
    { icon: Zap, label: 'Words Per Minute', value: wpm, unit: 'WPM', colorClass: 'text-highlight', bgClass: 'bg-highlight/20' },
    { icon: Target, label: 'Accuracy', value: accuracy, unit: '%', colorClass: 'text-success', bgClass: 'bg-success/20' },
    { icon: Trophy, label: 'Characters Typed', value: totalChars, unit: '', colorClass: 'text-primary', bgClass: 'bg-primary/20' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-8">
        <motion.h2
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className={`text-5xl font-black mb-2 drop-shadow-sm ${performance.color}`}
        >
          {performance.text}
        </motion.h2>
        <p className="text-foreground/70 font-medium text-lg">Here are your results</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-2 border-transparent hover:border-primary/20 transition-all"
          >
            <div className={`w-14 h-14 ${stat.bgClass} rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className={`w-8 h-8 ${stat.colorClass}`} />
            </div>
            <p className="text-foreground/60 font-bold text-sm mb-2 uppercase tracking-wider">{stat.label}</p>
            <p className="text-5xl font-black text-foreground">
              {stat.value}
              <span className="text-2xl text-foreground/40 ml-2">{stat.unit}</span>
            </p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] mb-8">
        <h3 className="text-xl font-black mb-6 text-foreground uppercase tracking-wide">Performance Breakdown</h3>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-foreground/70 font-bold">Speed</span>
              <span className="font-black text-foreground">{Math.min(100, Math.round((wpm / 80) * 100))}%</span>
            </div>
            <div className="h-4 bg-muted rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.round((wpm / 80) * 100))}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-highlight shadow-[0_0_10px_rgba(255,215,0,0.8)] rounded-full"
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-foreground/70 font-bold">Accuracy</span>
              <span className="font-black text-foreground">{accuracy}%</span>
            </div>
            <div className="h-4 bg-muted rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${accuracy}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                className="h-full bg-success shadow-[0_0_10px_rgba(57,255,20,0.8)] rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        <Button
          onClick={onRetake}
          size="lg"
          className="bg-primary hover:bg-secondary text-white px-8 py-6 text-lg font-bold shadow-[0_0_15px_rgba(0,128,255,0.4)] hover:shadow-[0_0_20px_rgba(255,20,147,0.6)] transition-all"
        >
          <RotateCcw className="w-6 h-6 mr-2" />
          Try Again
        </Button>
        <Button
          onClick={onHome}
          size="lg"
          variant="outline"
          className="px-8 py-6 text-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
        >
          <Home className="w-6 h-6 mr-2" />
          Back to Home
        </Button>
      </div>
    </motion.div>
  );
};

export default ResultsDashboard;
