
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, Zap, BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import TypingPracticeSection from '@/components/TypingPracticeSection.jsx';
import SpeedTestSection from '@/components/SpeedTestSection.jsx';
import TypingLessonsSection from '@/components/TypingLessonsSection.jsx';

const HomePage = () => {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const features = [
    {
      icon: Keyboard,
      title: 'Practice Mode',
      description: 'Improve your typing with real-time character-by-character feedback',
      colorClass: 'text-primary',
      bgClass: 'bg-primary/10',
      action: () => handleNavigate('practice'),
    },
    {
      icon: Zap,
      title: 'Speed Tests',
      description: 'Challenge yourself with timed tests and track your WPM progress',
      colorClass: 'text-highlight',
      bgClass: 'bg-highlight/20',
      action: () => handleNavigate('speed-test'),
    },
    {
      icon: BookOpen,
      title: 'Structured Lessons',
      description: 'Learn touch typing from basics to advanced with guided exercises',
      colorClass: 'text-success',
      bgClass: 'bg-success/20',
      action: () => handleNavigate('lessons'),
    },
  ];

  return (
    <>
      <Helmet>
        <title>TypeMaster - Improve Your Typing Skills</title>
        <meta name="description" content="Master touch typing with TypeMaster. Practice typing, take speed tests, and learn with structured lessons. Improve your WPM and accuracy today!" />
      </Helmet>

      <div className="min-h-screen bg-background selection:bg-secondary selection:text-white">
        <Header activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="pt-32 pb-16 px-6">
          <AnimatePresence mode="wait">
            {activeSection === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto mb-32">
                  <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <h1 className="text-6xl lg:text-8xl font-black text-foreground mb-8 leading-[1.1] tracking-tight">
                        Master the Art of{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                          Typing
                        </span>
                      </h1>
                      <p className="text-2xl text-foreground/70 mb-10 leading-relaxed font-medium">
                        Transform your typing skills with our interactive platform. Practice, test, and learn at your own pace with real-time feedback.
                      </p>
                      <div className="flex flex-wrap gap-6">
                        <Button
                          onClick={() => handleNavigate('practice')}
                          size="lg"
                          className="bg-primary hover:bg-secondary text-white px-10 py-8 text-xl font-black shadow-[0_0_20px_rgba(0,128,255,0.5)] hover:shadow-[0_0_30px_rgba(255,20,147,0.7)] transition-all rounded-2xl"
                        >
                          Start Practicing
                          <ArrowRight className="w-6 h-6 ml-3" />
                        </Button>
                        <Button
                          onClick={() => handleNavigate('speed-test')}
                          size="lg"
                          variant="outline"
                          className="px-10 py-8 text-xl font-bold border-4 border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-2xl"
                        >
                          Take Speed Test
                        </Button>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="relative"
                    >
                      <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,128,255,0.3)] border-8 border-white">
                        <img
                          src="https://images.unsplash.com/photo-1572216250247-41cd338c3877"
                          alt="Person typing on a modern keyboard with focused hands"
                          className="w-full h-auto object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/20 mix-blend-overlay" />
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8, type: 'spring' }}
                        className="absolute -bottom-8 -left-8 bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.15)] border-4 border-highlight"
                      >
                        <p className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Average Speed</p>
                        <p className="text-5xl font-black text-highlight">60+ <span className="text-2xl">WPM</span></p>
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1, type: 'spring' }}
                        className="absolute -top-8 -right-8 bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.15)] border-4 border-success"
                      >
                        <p className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Accuracy</p>
                        <p className="text-5xl font-black text-success">95%+</p>
                      </motion.div>
                    </motion.div>
                  </div>
                </section>

                {/* Features Section */}
                <section className="max-w-7xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-center mb-20"
                  >
                    <h2 className="text-5xl font-black text-foreground mb-6 tracking-tight">
                      Everything You Need to Excel
                    </h2>
                    <p className="text-2xl text-foreground/60 font-medium">
                      Choose your path to typing mastery
                    </p>
                  </motion.div>

                  <div className="grid md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        onClick={feature.action}
                        className="bg-white rounded-[2rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-4 border-transparent hover:border-primary/30 hover:shadow-[0_20px_40px_rgba(0,128,255,0.15)] transition-all cursor-pointer group"
                      >
                        <div className={`w-20 h-20 ${feature.bgClass} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                          <feature.icon className={`w-10 h-10 ${feature.colorClass}`} />
                        </div>
                        <h3 className="text-3xl font-black text-foreground mb-4">
                          {feature.title}
                        </h3>
                        <p className="text-foreground/70 mb-8 leading-relaxed font-medium text-lg">
                          {feature.description}
                        </p>
                        <Button
                          variant="ghost"
                          className="text-primary hover:text-secondary hover:bg-transparent p-0 h-auto font-black text-lg group-hover:translate-x-2 transition-transform"
                        >
                          Get Started
                          <ArrowRight className="w-6 h-6 ml-2" />
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* Stats Section */}
                <section className="max-w-7xl mx-auto mt-32">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient rounded-[3rem] p-16 text-white text-center shadow-[0_20px_50px_rgba(255,20,147,0.3)]"
                  >
                    <h2 className="text-5xl font-black mb-6 tracking-tight">
                      Ready to Improve Your Typing?
                    </h2>
                    <p className="text-2xl mb-10 font-medium text-white/90 max-w-3xl mx-auto">
                      Join thousands of users who have already improved their typing speed and accuracy
                    </p>
                    <Button
                      onClick={() => handleNavigate('practice')}
                      size="lg"
                      className="bg-white text-primary hover:bg-highlight hover:text-foreground px-12 py-8 text-xl font-black shadow-xl transition-all rounded-2xl"
                    >
                      Start Your Journey
                      <ArrowRight className="w-6 h-6 ml-3" />
                    </Button>
                  </motion.div>
                </section>
              </motion.div>
            )}

            {activeSection === 'practice' && (
              <motion.div
                key="practice"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <TypingPracticeSection />
              </motion.div>
            )}

            {activeSection === 'speed-test' && (
              <motion.div
                key="speed-test"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <SpeedTestSection />
              </motion.div>
            )}

            {activeSection === 'lessons' && (
              <motion.div
                key="lessons"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <TypingLessonsSection />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </>
  );
};

export default HomePage;
