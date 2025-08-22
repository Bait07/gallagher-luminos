import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import { KeyFeaturesSectionProps } from './types/types';
import { keyFeaturesStyles } from './styles/styles';
import { features } from './data';

const KeyFeaturesSection: React.FC<KeyFeaturesSectionProps> = () => {
  return (
    <Box sx={keyFeaturesStyles.container}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Typography
            variant="h2"
            component="h2"
            align="center"
            gutterBottom
            sx={keyFeaturesStyles.title}
          >
            Key Features
          </Typography>

          <Typography
            variant="h5"
            align="center"
            sx={keyFeaturesStyles.subtitle}
          >
            Discover the powerful capabilities that make Luminos the
            industry-leading RMIS platform.
          </Typography>
        </motion.div>

        <Box sx={keyFeaturesStyles.featuresContainer}>
          {features.map((feature, index) => (
            <Box sx={keyFeaturesStyles.featureBox} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card sx={keyFeaturesStyles.card}>
                  <CardContent sx={keyFeaturesStyles.cardContent}>
                    <Box sx={keyFeaturesStyles.iconContainer}>
                      {feature.icon}
                    </Box>

                    <Chip
                      label={feature.category}
                      size="small"
                      sx={keyFeaturesStyles.chip}
                    />

                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={keyFeaturesStyles.featureTitle}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={keyFeaturesStyles.featureDescription}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default KeyFeaturesSection;
