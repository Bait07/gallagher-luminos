import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import {
  Analytics,
  CheckCircle,
  CompareArrows,
  DataUsage,
  TrendingUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const SmartBenchmarking: React.FC = () => {
  const features = [
    {
      icon: <Analytics />,
      title: 'Interactive Real-time Analysis',
      description: 'Root cause analysis across more than a dozen metrics',
    },
    {
      icon: <DataUsage />,
      title: 'Opportunity Finder',
      description:
        'Slice outcomes by business division, jurisdiction, accident type, industry, and medical treatment quality',
    },
    {
      icon: <CompareArrows />,
      title: 'Quantified Drivers',
      description:
        'Each driver of opportunity is quantified relative to the SMART benchmark',
    },
  ];

  const benefits = [
    'Improves accuracy of claim range and clarifies ways to reduce total claim costs',
    'Provides systematic comparison based on dozens of claim characteristics',
    'Reduces error rate by incorporating unique business details and claim complexity',
    'Creates targeted recommendations for proactive program improvement',
    'Offers year-over-year claim trend insights to support better business decisions',
    'Helps focus resources on claims most likely to have severe business impact',
  ];

  const smartAdvantages = [
    'Provides precise, claim-level comparisons',
    'Captures changes in complexity over time',
    'Ensures clients have real-time access to claims outcomes in the most transparent and dynamic format available',
  ];

  const variables = [
    'Accident type',
    'Jurisdiction',
    'Job class',
    'Medical procedures',
    'Diagnoses',
    'And many others',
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
              fontSize: {
                xs: '2rem', // Más pequeño en móviles
                sm: '2.5rem', // Mediano en tablets
                md: '3.75rem', // Tamaño original en desktop
              },
              lineHeight: {
                xs: 1.2,
                sm: 1.3,
                md: 1.4,
              },
              px: { xs: 2, sm: 0 }, // Padding horizontal en móviles
            }}
          >
            Introducing SMART Benchmarking
          </Typography>

          <Typography
            variant="h5"
            align="center"
            sx={{
              color: '#666666',
              mb: 2,
              maxWidth: 800,
              mx: 'auto',
              lineHeight: 1.6,
              fontSize: {
                xs: '1.1rem', // Más pequeño en móviles
                sm: '1.25rem', // Mediano en tablets
                md: '1.5rem', // Tamaño original en desktop
              },
              px: { xs: 2, sm: 0 }, // Padding horizontal en móviles
            }}
          >
            A new Dashboard from LUMINOS
          </Typography>

          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Chip label="By: Joe Powell" color="primary" sx={{ mr: 2 }} />
            <Chip label="February 22, 2023" color="secondary" />
          </Box>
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
                Context
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#666666',
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                Driving action through analytical insights continues to be a
                priority across the Insurance industry, encouraging both risk
                managers and carriers to tap into new capabilities that drive
                operational efficiency in claims programs.
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#666666',
                  lineHeight: 1.8,
                }}
              >
                Benchmarking is crucial to a successful claims operation, but
                the approach the industry has taken over the years has varied in
                efficiency and relevance.
              </Typography>
            </CardContent>
          </Card>
        </motion.div>

        {/* Problem Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card
            sx={{
              mb: 6,
              backgroundColor: '#ffebee',
              border: '2px solid #f44336',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{
                  color: '#d32f2f',
                  fontWeight: 600,
                  mb: 3,
                }}
              >
                The Problem with Traditional Benchmarking
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#666666',
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                Relying solely on industry benchmarks to inform claims
                management can mislead key strategic decisions:
              </Typography>

              <List>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: '#f44336',
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary="Most benchmarks rely on industry-specific comparisons, including vastly different exposures at the claim level, even within the same jurisdiction."
                    sx={{
                      '& .MuiListItemText-primary': {
                        color: '#666666',
                        lineHeight: 1.6,
                      },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: '#f44336',
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary="Inaccurate information and data can negatively impact claims programs and increase total cost of risk."
                    sx={{
                      '& .MuiListItemText-primary': {
                        color: '#666666',
                        lineHeight: 1.6,
                      },
                    }}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </motion.div>

        {/* Image Section 1 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Box sx={{ mb: 6, textAlign: 'center' }}>
            <Box
              component="img"
              src={process.env.PUBLIC_URL + '/images/sl-1.jpg'}
              alt="SMART Benchmarking Slide 1"
              sx={{
                maxWidth: '100%',
                height: 'auto',
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              }}
            />
          </Box>
        </motion.div>

        {/* SMART Introduction Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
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
                Introducing SMART (Severity Mix Adjusted Rating Technique)
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#ffffff',
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                In 2016, Gallagher Bassett introduced a new approach to
                benchmarking claim outcomes, called <strong>SMART</strong>.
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
                Key aspects:
              </Typography>

              <List>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <CheckCircle sx={{ color: '#faa61a' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Each client's claims are compared to hundreds of other claims of like complexity."
                    sx={{
                      '& .MuiListItemText-primary': {
                        color: '#ffffff',
                        lineHeight: 1.6,
                      },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <CheckCircle sx={{ color: '#faa61a' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Variables factored in include:"
                    sx={{
                      '& .MuiListItemText-primary': {
                        color: '#ffffff',
                        lineHeight: 1.6,
                      },
                    }}
                  />
                </ListItem>
              </List>

              <Box sx={{ ml: 4, mb: 3 }}>
                {variables.map((variable, index) => (
                  <Typography
                    key={index}
                    variant="body2"
                    sx={{
                      color: '#ffffff',
                      lineHeight: 1.6,
                      mb: 0.5,
                    }}
                  >
                    • {variable}
                  </Typography>
                ))}
              </Box>

              <Box sx={{ backgroundColor: '#faa61a', p: 2, borderRadius: 1 }}>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#ffffff',
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  ✅ The result: More meaningful comparisons and precise
                  benchmarks, which provide clarity on where opportunities exist
                  and where to focus.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Dashboard Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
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
                SMART Benchmarking Dashboard
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#666666',
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                In 2023, GB launched the{' '}
                <strong>SMART Benchmarking Dashboard</strong>, an enhancement to
                Luminos, offering <strong>unparalleled data insights</strong>{' '}
                into claims management performance.
              </Typography>

              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  color: '#005984',
                  fontWeight: 600,
                  mb: 3,
                }}
              >
                Features
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
                {features.map((feature, index) => (
                  <Box
                    key={index}
                    sx={{
                      flex: { xs: '1 1 100%', md: '1 1 calc(33.333% - 16px)' },
                      minWidth: 0,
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
                        <CardContent sx={{ p: 3, textAlign: 'center' }}>
                          <Box
                            sx={{
                              backgroundColor: '#faa61a',
                              borderRadius: '50%',
                              width: 60,
                              height: 60,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              mx: 'auto',
                              mb: 2,
                            }}
                          >
                            {React.cloneElement(feature.icon, {
                              sx: { color: '#ffffff', fontSize: 30 },
                            })}
                          </Box>

                          <Typography
                            variant="h6"
                            component="h3"
                            gutterBottom
                            sx={{
                              color: '#005984',
                              fontWeight: 600,
                              mb: 2,
                            }}
                          >
                            {feature.title}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{
                              color: '#666666',
                              lineHeight: 1.6,
                            }}
                          >
                            {feature.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Box>
                ))}
              </Box>

              <Box sx={{ backgroundColor: '#e3f2fd', p: 3, borderRadius: 1 }}>
                <Typography
                  variant="body1"
                  sx={{
                    color: '#005984',
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  👉 Each driver of opportunity is{' '}
                  <strong>quantified relative to the SMART benchmark</strong>,
                  making it easy to prioritize areas for improvement.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Card sx={{ mb: 6, backgroundColor: '#faa61a', color: '#ffffff' }}>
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
                Benefits of SMART Benchmarking Dashboard
              </Typography>

              <List>
                {benefits.map((benefit, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#ffffff' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={benefit}
                      sx={{
                        '& .MuiListItemText-primary': {
                          color: '#ffffff',
                          lineHeight: 1.6,
                        },
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </motion.div>

        {/* Image Section 2 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <Box sx={{ mb: 6, textAlign: 'center' }}>
            <Box
              component="img"
              src={process.env.PUBLIC_URL + '/images/slide2.jpg'}
              alt="SMART Benchmarking Slide 2"
              sx={{
                maxWidth: '100%',
                height: 'auto',
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              }}
            />
          </Box>
        </motion.div>

        {/* Why Different Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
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
                Why SMART Benchmarking is Different
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#ffffff',
                  lineHeight: 1.8,
                  mb: 3,
                }}
              >
                Unlike industry-based benchmarks, which can lead to misleading
                conclusions, <strong>SMART</strong>:
              </Typography>

              <List>
                {smartAdvantages.map((advantage, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <TrendingUp sx={{ color: '#faa61a' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={advantage}
                      sx={{
                        '& .MuiListItemText-primary': {
                          color: '#ffffff',
                          lineHeight: 1.6,
                        },
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

export default SmartBenchmarking;
