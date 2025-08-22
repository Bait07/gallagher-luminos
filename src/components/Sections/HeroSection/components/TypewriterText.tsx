import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { TypewriterTextProps } from '../types/types';
import { heroSectionStyles } from '../styles/styles';

const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  speed = 50,
  delay = 0,
  className,
  highlightWords = [],
  highlightColor = '#faa61a',
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTyping(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isTyping) return;

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, speed);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, text, speed, isTyping]);

  // Función para renderizar texto con palabras resaltadas
  const renderHighlightedText = (text: string) => {
    if (highlightWords.length === 0) {
      return text;
    }

    const words = text.split(' ');
    return words.map((word, index) => {
      const isHighlighted = highlightWords.some(highlightWord =>
        word.toLowerCase().includes(highlightWord.toLowerCase())
      );

      return (
        <Box
          key={index}
          component="span"
          sx={{
            color: isHighlighted ? highlightColor : 'inherit',
            fontWeight: isHighlighted ? 700 : 'inherit',
          }}
        >
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </Box>
      );
    });
  };

  return (
    <Box sx={{ display: 'inline-block', minWidth: '1px' }}>
      <Box
        component="span"
        className={className}
        sx={{
          display: 'inline',
          color: 'inherit',
          fontFamily: 'inherit',
          fontSize: 'inherit',
          fontWeight: 'inherit',
          lineHeight: 'inherit',
          whiteSpace: 'pre-wrap',
        }}
      >
        {renderHighlightedText(displayText)}
      </Box>
      {isTyping && currentIndex < text.length && (
        <Box component="span" sx={heroSectionStyles.typewriterCursor} />
      )}
    </Box>
  );
};

export default TypewriterText;
