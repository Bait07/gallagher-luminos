import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';

interface RotatingTypewriterTextProps {
  phrases: string[];
  deleteSpeed?: number;
  typeSpeed?: number;
  delay?: number;
  rotationDelay?: number;
  highlightColor?: string;
  className?: string;
}

const RotatingTypewriterText: React.FC<RotatingTypewriterTextProps> = ({
  phrases,
  deleteSpeed = 80,
  typeSpeed = 80,
  delay = 4000,
  rotationDelay = 3000,
  highlightColor = '#faa61a',
  className,
}) => {
  const [displayText, setDisplayText] = useState(phrases[0]);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(phrases[0].length);
  const [phase, setPhase] = useState<'waiting' | 'deleting' | 'typing'>(
    'waiting'
  );

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setPhase('deleting');
      setIsDeleting(true);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (phase === 'deleting' && currentIndex > 0) {
      const timer = setTimeout(() => {
        setCurrentIndex(currentIndex - 1);
        setDisplayText(phrases[currentPhraseIndex].slice(0, currentIndex - 1));
      }, deleteSpeed);

      return () => clearTimeout(timer);
    } else if (phase === 'deleting' && currentIndex === 0) {
      setPhase('typing');
      setIsDeleting(false);
      setIsTyping(true);
      setCurrentIndex(0);
      // Move to next phrase
      const nextIndex = (currentPhraseIndex + 1) % phrases.length;
      setCurrentPhraseIndex(nextIndex);
    }
  }, [currentIndex, phase, deleteSpeed, phrases, currentPhraseIndex]);

  useEffect(() => {
    if (
      phase === 'typing' &&
      currentIndex < phrases[currentPhraseIndex].length
    ) {
      const timer = setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
        setDisplayText(phrases[currentPhraseIndex].slice(0, currentIndex + 1));
      }, typeSpeed);

      return () => clearTimeout(timer);
    } else if (
      phase === 'typing' &&
      currentIndex === phrases[currentPhraseIndex].length
    ) {
      setIsTyping(false);
      // Wait before starting next rotation
      const rotationTimer = setTimeout(() => {
        setPhase('deleting');
        setIsDeleting(true);
        setCurrentIndex(phrases[currentPhraseIndex].length);
      }, rotationDelay);

      return () => clearTimeout(rotationTimer);
    }
  }, [
    currentIndex,
    phase,
    typeSpeed,
    phrases,
    currentPhraseIndex,
    rotationDelay,
  ]);

  return (
    <Box
      component="span"
      className={className}
      sx={{
        color: highlightColor,
        fontWeight: 700,
        display: 'inline-block',
        minWidth: '1px',
      }}
    >
      {displayText}
      {(isDeleting || isTyping) && (
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            width: '2px',
            height: '1em',
            backgroundColor: highlightColor,
            marginLeft: '2px',
            animation: 'blink 1s infinite',
          }}
        />
      )}
    </Box>
  );
};

export default RotatingTypewriterText;
