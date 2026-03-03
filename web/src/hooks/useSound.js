
import { useCallback } from 'react';
import { useSoundContext } from '../contexts/SoundContext.jsx';

export const useSound = () => {
  const { isSoundEnabled } = useSoundContext();

  const playTone = useCallback((frequency, type, duration) => {
    if (!isSoundEnabled) return;
    
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      const audioCtx = new AudioContext();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

      // Moderate volume level ~0.3
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  }, [isSoundEnabled]);

  const playCorrectSound = useCallback(() => {
    // High-pitched 'ding' bell tone at 800Hz for 200ms
    playTone(800, 'sine', 0.2);
  }, [playTone]);

  const playIncorrectSound = useCallback(() => {
    // Low-pitched 'buzz' error tone at 300Hz for 150ms
    playTone(300, 'sawtooth', 0.15);
  }, [playTone]);

  return { playCorrectSound, playIncorrectSound };
};
