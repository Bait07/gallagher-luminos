import React from 'react';
import { Box, Button, Container, Paper, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { HeroSectionProps } from './types/types';
import { heroSectionStyles } from './styles/styles';
import TypewriterText from './components/TypewriterText';
import RotatingTypewriterText from './components/RotatingTypewriterText';
import BookDemoForm from './components/BookDemoForm';

const HeroSection: React.FC<HeroSectionProps> = () => {
  const alternativePhrases = [
    'Intelligent Risk Solutions',
    'Advanced Analytics Platform',
    'Comprehensive RMIS System',
    'Real-time Data Insights',
    'Automated Workflow Tools',
  ];

  const handleBookDemo = () => {
    // Scroll to demo form
    const demoForm = document.querySelector('[data-form="book-demo"]');
    if (demoForm) {
      demoForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box sx={heroSectionStyles.container}>
      {/* Background pattern */}
      <Box sx={heroSectionStyles.backgroundPattern} />

      <Container maxWidth="lg">
        <Box sx={heroSectionStyles.contentContainer}>
          {/* Content */}
          <Box sx={heroSectionStyles.contentBox}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={heroSectionStyles.title}
              >
                Luminos:{' '}
                <Box
                  component="span"
                  sx={heroSectionStyles.titleTypewriterText}
                >
                  Empowering Businesses with
                  <br />
                  <RotatingTypewriterText
                    phrases={alternativePhrases}
                    deleteSpeed={80}
                    typeSpeed={80}
                    delay={4000}
                    rotationDelay={3000}
                    highlightColor="#faa61a"
                  />
                </Box>
              </Typography>

              <Typography variant="h5" sx={heroSectionStyles.subtitle}>
                <TypewriterText
                  text="Streamline your risk, claims, and reporting with GB's award-winning RMIS platform."
                  speed={30}
                  delay={1000}
                />
              </Typography>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              ></motion.div>
            </motion.div>
          </Box>

          {/* Book Demo Form */}
          <Box sx={heroSectionStyles.visualBox}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <BookDemoForm />
            </motion.div>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
