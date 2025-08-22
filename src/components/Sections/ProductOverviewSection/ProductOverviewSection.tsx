import React from 'react';
import { Box, Card, CardContent, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { ProductOverviewSectionProps } from './types/types';
import { productOverviewStyles } from './styles/styles';
import { benefits } from './data';

const ProductOverviewSection: React.FC<ProductOverviewSectionProps> = () => {
  return (
    <Box sx={productOverviewStyles.container}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          component="h2"
          align="center"
          gutterBottom
          sx={productOverviewStyles.title}
        >
          Why Luminos?
        </Typography>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Typography
            variant="h5"
            align="center"
            sx={productOverviewStyles.subtitle}
          >
            A comprehensive Risk Management Information System (RMIS) that
            combines cloud technology with Gallagher Bassett's expertise to
            deliver exceptional results.
          </Typography>
        </motion.div>

        <Box sx={productOverviewStyles.benefitsContainer}>
          {benefits.map((benefit, index) => (
            <Box sx={productOverviewStyles.benefitBox} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
              >
                <Card sx={productOverviewStyles.card}>
                  <CardContent sx={productOverviewStyles.cardContent}>
                    <Box sx={productOverviewStyles.iconContainer}>
                      {benefit.icon}
                    </Box>
                    <Typography
                      variant="h5"
                      component="h3"
                      gutterBottom
                      sx={productOverviewStyles.benefitTitle}
                    >
                      {benefit.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={productOverviewStyles.benefitDescription}
                    >
                      {benefit.description}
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

export default ProductOverviewSection;
