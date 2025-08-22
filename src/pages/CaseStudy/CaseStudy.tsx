import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Typography,
} from '@mui/material';
import {
  Analytics,
  Business,
  CheckCircle,
  FormatQuote,
  Speed,
  Star,
  TrendingUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const CaseStudy: React.FC = () => {
  const results = [
    {
      icon: <Speed />,
      title: 'Cycle Time',
      value: 'From months to days',
      description: 'Automated data collection',
      color: '#4CAF50',
    },
    {
      icon: <TrendingUp />,
      title: 'Efficiency',
      value: '75% less hours',
      description: 'Only 25% of previous time',
      color: '#2196F3',
    },
    {
      icon: <Analytics />,
      title: 'Accuracy',
      value: 'Higher reliability',
      description: 'More precise data for decisions',
      color: '#FF9800',
    },
  ];

  const keyElements = [
    {
      icon: <Business />,
      title: 'Hybrid TPA RMIS Solution',
      description: 'Merges Origami Risk + GB experience and proprietary tools',
    },
    {
      icon: <Analytics />,
      title: 'Interactive Dashboards',
      description:
        'Performance metrics, claims management quality, KPIs and legal aspects',
    },
    {
      icon: <Star />,
      title: 'Most Comprehensive Feature Set',
      description:
        'The most complete market offering for this type of solutions',
    },
    {
      icon: <CheckCircle />,
      title: 'High Satisfaction',
      description:
        'NPS (Net Promoter Score) of 9.7 - extremely high customer satisfaction',
    },
  ];

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Typography
            variant="h2"
            component="h1"
            align="center"
            gutterBottom
            sx={{
              color: '#005984',
              fontWeight: 700,
              mb: 2,
            }}
          >
            Case Study – Luminos
          </Typography>

          <Typography
            variant="h5"
            align="center"
            sx={{
              color: '#666666',
              mb: 6,
              maxWidth: 800,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Digital transformation in risk management for a global organization
            in the retail/restaurant sector
          </Typography>
        </motion.div>

        {/* Context Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card sx={{ mb: 6, backgroundColor: '#ffffff' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{
                  color: '#005984',
                  fontWeight: 600,
                  mb: 3,
                }}
              >
                Client Context
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Chip
                  label="Global Client"
                  color="primary"
                  sx={{ mb: 2, mr: 1 }}
                />
                <Chip
                  label="Retail/Restaurant Sector"
                  color="secondary"
                  sx={{ mb: 2, mr: 1 }}
                />
                <Chip label="80+ Countries" color="success" sx={{ mb: 2 }} />
              </Box>

              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  color: '#005984',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Initial Situation:
              </Typography>

              <Box
                component="ul"
                sx={{
                  pl: 3,
                  '& li': {
                    mb: 1,
                    color: '#666666',
                    lineHeight: 1.6,
                  },
                }}
              >
                <li>
                  Manual and very heavy process to collect and consolidate
                  property insurance renewal information worldwide
                </li>
                <li>It was slow (months of data collection)</li>
                <li>Expensive in work hours</li>
                <li>Generated information errors</li>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Solution Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card sx={{ mb: 6, backgroundColor: '#005984', color: '#ffffff' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{
                  color: '#ffffff',
                  fontWeight: 600,
                  mb: 3,
                }}
              >
                Solution Implemented
              </Typography>

              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  color: '#faa61a',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Gallagher Bassett used Luminos along with its Expanded Services
                to:
              </Typography>

              <Box
                component="ul"
                sx={{
                  pl: 3,
                  '& li': {
                    mb: 1,
                    color: '#ffffff',
                    lineHeight: 1.6,
                  },
                }}
              >
                <li>
                  Automate data collection in more than{' '}
                  <strong>80 countries</strong>
                </li>
                <li>
                  Design easy-to-use online processes with validations to ensure
                  information quality
                </li>
                <li>
                  Provide access to{' '}
                  <strong>real-time analysis and monitoring tools</strong>
                </li>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Typography
            variant="h3"
            component="h2"
            align="center"
            gutterBottom
            sx={{
              color: '#005984',
              fontWeight: 700,
              mb: 4,
            }}
          >
            Results Obtained
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 4,
              mb: 6,
            }}
          >
            {results.map((result, index) => (
              <Box
                key={index}
                sx={{
                  flex: '1 1 300px',
                  maxWidth: {
                    xs: '100%',
                    md: 'calc(33.333% - 16px)',
                  },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      textAlign: 'center',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box
                        sx={{
                          backgroundColor: result.color,
                          borderRadius: '50%',
                          width: 80,
                          height: 80,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 3,
                        }}
                      >
                        {React.cloneElement(result.icon, {
                          sx: { color: '#ffffff', fontSize: 40 },
                        })}
                      </Box>

                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        sx={{
                          color: '#005984',
                          fontWeight: 600,
                          mb: 2,
                        }}
                      >
                        {result.title}
                      </Typography>

                      <Typography
                        variant="h4"
                        sx={{
                          color: result.color,
                          fontWeight: 700,
                          mb: 2,
                        }}
                      >
                        {result.value}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          color: '#666666',
                          lineHeight: 1.6,
                        }}
                      >
                        {result.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>
            ))}
          </Box>
        </motion.div>

        {/* Key Elements Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Typography
            variant="h3"
            component="h2"
            align="center"
            gutterBottom
            sx={{
              color: '#005984',
              fontWeight: 700,
              mb: 4,
            }}
          >
            Key Elements of Luminos
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 4,
              mb: 6,
            }}
          >
            {keyElements.map((element, index) => (
              <Box
                key={index}
                sx={{
                  flex: '1 1 400px',
                  maxWidth: {
                    xs: '100%',
                    md: 'calc(50% - 16px)',
                  },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mb: 2,
                        }}
                      >
                        <Box
                          sx={{
                            backgroundColor: '#faa61a',
                            borderRadius: '50%',
                            p: 1,
                            mr: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {React.cloneElement(element.icon, {
                            sx: { color: '#ffffff', fontSize: 24 },
                          })}
                        </Box>
                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{
                            color: '#005984',
                            fontWeight: 600,
                          }}
                        >
                          {element.title}
                        </Typography>
                      </Box>

                      <Typography
                        variant="body1"
                        sx={{
                          color: '#666666',
                          lineHeight: 1.6,
                        }}
                      >
                        {element.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Box>
            ))}
          </Box>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card sx={{ backgroundColor: '#faa61a', color: '#ffffff' }}>
            <CardContent sx={{ p: 4, textAlign: 'center' }}>
              <FormatQuote sx={{ fontSize: 60, mb: 2, opacity: 0.8 }} />

              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  color: '#ffffff',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Joe Zinga (SVP – Risk Management en GB)
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: '#ffffff',
                  fontStyle: 'italic',
                  lineHeight: 1.6,
                  maxWidth: 800,
                  mx: 'auto',
                }}
              >
                "At Gallagher Bassett, we are continuously thinking about how we
                can merge our can merge our can merge our claims expertise,
                intellectual capital, and computing technologies with our
                ecosystem of LUMINOS RMIS tools. add-on RMIS features and
                functions extends the reach of enterprise-wide risk management
                programs, easily manages diverse data sets, and simplifies
                information consolidation."
              </Typography>
            </CardContent>
          </Card>
        </motion.div>

        {/* Conclusion Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card sx={{ mt: 6, backgroundColor: '#005984', color: '#ffffff' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{
                  color: '#ffffff',
                  fontWeight: 600,
                  mb: 3,
                }}
              >
                Conclusion
              </Typography>

              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  color: '#faa61a',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Luminos is not just software, but a hybrid ecosystem that:
              </Typography>

              <Box
                component="ul"
                sx={{
                  pl: 3,
                  '& li': {
                    mb: 1,
                    color: '#ffffff',
                    lineHeight: 1.6,
                  },
                }}
              >
                <li>Combines technology + claims management experience</li>
                <li>
                  Provides <strong>efficiency, speed and cost reduction</strong>
                </li>
                <li>Scales globally with tangible results</li>
                <li>
                  Positions itself as one of the{' '}
                  <strong>
                    most complete and innovative solutions in the RMIS sector
                  </strong>
                </li>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

export default CaseStudy;
