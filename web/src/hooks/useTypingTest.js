
import { useState, useEffect, useCallback, useRef } from 'react';

export const useTypingTest = (targetText, duration = null) => {
  const [typedText, setTypedText] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [errors, setErrors] = useState(0);
  const timerRef = useRef(null);

  // Calculate WPM
  const calculateWPM = useCallback(() => {
    if (!startTime) return 0;
    const timeElapsed = endTime ? (endTime - startTime) / 1000 / 60 : (Date.now() - startTime) / 1000 / 60;
    if (timeElapsed === 0) return 0;
    const wordsTyped = typedText.length / 5; // Standard: 5 characters = 1 word
    return Math.round(wordsTyped / timeElapsed);
  }, [typedText, startTime, endTime]);

  // Calculate accuracy
  const calculateAccuracy = useCallback(() => {
    if (typedText.length === 0) return 100;
    const correctChars = typedText.length - errors;
    return Math.round((correctChars / typedText.length) * 100);
  }, [typedText, errors]);

  // Start test
  const startTest = useCallback(() => {
    setIsActive(true);
    setStartTime(Date.now());
    setTypedText('');
    setErrors(0);
    setEndTime(null);
    if (duration) {
      setTimeLeft(duration);
    }
  }, [duration]);

  // Stop test
  const stopTest = useCallback(() => {
    setIsActive(false);
    setEndTime(Date.now());
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, []);

  // Reset test
  const resetTest = useCallback(() => {
    setIsActive(false);
    setTypedText('');
    setErrors(0);
    setStartTime(null);
    setEndTime(null);
    setTimeLeft(duration);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, [duration]);

  // Handle character input
  const handleCharacter = useCallback((char) => {
    if (!isActive && !startTime) {
      startTest();
    }
    
    const currentIndex = typedText.length;
    if (currentIndex < targetText.length) {
      setTypedText(prev => prev + char);
      if (char !== targetText[currentIndex]) {
        setErrors(prev => prev + 1);
      }
    }
  }, [typedText, targetText, isActive, startTime, startTest]);

  // Handle backspace
  const handleBackspace = useCallback(() => {
    if (typedText.length > 0) {
      const removedChar = typedText[typedText.length - 1];
      const expectedChar = targetText[typedText.length - 1];
      setTypedText(prev => prev.slice(0, -1));
      if (removedChar !== expectedChar) {
        setErrors(prev => Math.max(0, prev - 1));
      }
    }
  }, [typedText, targetText]);

  // Timer effect
  useEffect(() => {
    if (isActive && duration && timeLeft !== null) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            stopTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [isActive, duration, timeLeft, stopTest]);

  // Auto-complete when all text is typed
  useEffect(() => {
    if (typedText.length === targetText.length && isActive) {
      stopTest();
    }
  }, [typedText, targetText, isActive, stopTest]);

  return {
    typedText,
    isActive,
    timeLeft,
    startTime,
    endTime,
    errors,
    wpm: calculateWPM(),
    accuracy: calculateAccuracy(),
    startTest,
    stopTest,
    resetTest,
    handleCharacter,
    handleBackspace,
  };
};
