import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  LinearProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { AccessTime, People, TouchApp, TrendingUp } from '@mui/icons-material';
import { motion } from 'framer-motion';

// Datos falsos para el dashboard
const fakeData = {
  // Métricas generales
  totalVisitors: 15420,
  totalSessions: 23450,
  averageSessionDuration: '4m 32s',
  bounceRate: '23.4%',
  conversionRate: '8.7%',

  // Tiempo en páginas
  pagePerformance: [
    { page: 'Home', time: '3m 45s', visitors: 8234, engagement: 87 },
    { page: 'Services', time: '5m 12s', visitors: 6543, engagement: 92 },
    { page: 'Case Study', time: '4m 18s', visitors: 4321, engagement: 89 },
    {
      page: 'SMART Benchmarking',
      time: '6m 34s',
      visitors: 2987,
      engagement: 94,
    },
  ],

  // Países más activos
  topCountries: [
    { country: 'United States', visitors: 6543, percentage: 42.4 },
    { country: 'Canada', visitors: 2341, percentage: 15.2 },
    { country: 'United Kingdom', visitors: 1876, percentage: 12.2 },
    { country: 'Australia', visitors: 1432, percentage: 9.3 },
    { country: 'Germany', visitors: 987, percentage: 6.4 },
  ],

  // Ciudades más activas
  topCities: [
    { city: 'New York', country: 'US', visitors: 1234, percentage: 8.0 },
    { city: 'Toronto', country: 'CA', visitors: 987, percentage: 6.4 },
    { city: 'London', country: 'UK', visitors: 876, percentage: 5.7 },
    { city: 'Sydney', country: 'AU', visitors: 654, percentage: 4.2 },
    { city: 'Chicago', country: 'US', visitors: 543, percentage: 3.5 },
  ],

  // Canales de adquisición
  acquisitionChannels: [
    {
      channel: 'Google Ads',
      visitors: 5432,
      percentage: 35.2,
      conversion: 12.3,
    },
    { channel: 'LinkedIn', visitors: 4321, percentage: 28.0, conversion: 15.7 },
    {
      channel: 'Direct Traffic',
      visitors: 2345,
      percentage: 15.2,
      conversion: 8.9,
    },
    {
      channel: 'Email Marketing',
      visitors: 1876,
      percentage: 12.2,
      conversion: 22.1,
    },
    {
      channel: 'Social Media',
      visitors: 1546,
      percentage: 10.0,
      conversion: 6.8,
    },
  ],

  // Eventos de interacción
  userInteractions: [
    { event: 'Form Submissions', count: 1342, trend: '+12.5%' },
    { event: 'Button Clicks', count: 8765, trend: '+8.3%' },
    { event: 'Page Scrolls', count: 23450, trend: '+15.2%' },
    { event: 'Time on Site', count: 15420, trend: '+6.7%' },
  ],

  // Datos de formularios (sin información sensible)
  formAnalytics: {
    totalSubmissions: 1342,
    completionRate: '78.5%',
    averageTimeToComplete: '2m 34s',
    topJobTitles: [
      'Risk Manager',
      'Claims Director',
      'Operations Manager',
      'IT Director',
      'Compliance Officer',
    ],
    companySizes: [
      { size: 'Enterprise (1000+)', percentage: 45.2 },
      { size: 'Mid-size (100-999)', percentage: 32.1 },
      { size: 'Small (10-99)', percentage: 22.7 },
    ],
  },
};

const MarketingData: React.FC = () => {
  return (
    <Container maxWidth={false} sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            color: '#005984',
            fontWeight: 700,
            mb: 1,
          }}
        >
          Marketing Data Analytics
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: '#666666',
            mb: 4,
            maxWidth: 800,
          }}
        >
          Comprehensive analytics dashboard to help the marketing team focus on
          the right niches, countries, cities, and user preferences.
        </Typography>
      </motion.div>

      {/* Métricas principales */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
          <Box
            sx={{
              flex: {
                xs: '1 1 100%',
                sm: '1 1 calc(50% - 12px)',
                md: '1 1 calc(25% - 18px)',
              },
            }}
          >
            <Card sx={{ height: '100%', backgroundColor: '#f8f9fa' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <People sx={{ color: '#005984', mr: 1 }} />
                  <Typography variant="h6" color="textSecondary">
                    Total Visitors
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  sx={{ color: '#005984', fontWeight: 600 }}
                >
                  {fakeData.totalVisitors.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  +12.5% from last month
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Box
            sx={{
              flex: {
                xs: '1 1 100%',
                sm: '1 1 calc(50% - 12px)',
                md: '1 1 calc(25% - 18px)',
              },
            }}
          >
            <Card sx={{ height: '100%', backgroundColor: '#f8f9fa' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AccessTime sx={{ color: '#005984', mr: 1 }} />
                  <Typography variant="h6" color="textSecondary">
                    Avg. Session
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  sx={{ color: '#005984', fontWeight: 600 }}
                >
                  {fakeData.averageSessionDuration}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  +8.3% from last month
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Box
            sx={{
              flex: {
                xs: '1 1 100%',
                sm: '1 1 calc(50% - 12px)',
                md: '1 1 calc(25% - 18px)',
              },
            }}
          >
            <Card sx={{ height: '100%', backgroundColor: '#f8f9fa' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUp sx={{ color: '#005984', mr: 1 }} />
                  <Typography variant="h6" color="textSecondary">
                    Conversion Rate
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  sx={{ color: '#005984', fontWeight: 600 }}
                >
                  {fakeData.conversionRate}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  +2.1% from last month
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Box
            sx={{
              flex: {
                xs: '1 1 100%',
                sm: '1 1 calc(50% - 12px)',
                md: '1 1 calc(25% - 18px)',
              },
            }}
          >
            <Card sx={{ height: '100%', backgroundColor: '#f8f9fa' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TouchApp sx={{ color: '#005984', mr: 1 }} />
                  <Typography variant="h6" color="textSecondary">
                    Total Sessions
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  sx={{ color: '#005984', fontWeight: 600 }}
                >
                  {fakeData.totalSessions.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  +15.2% from last month
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </motion.div>

      {/* Performance de páginas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography
              variant="h5"
              sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
            >
              Page Performance Analysis
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Page</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Avg. Time</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Visitors</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Engagement</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fakeData.pagePerformance.map((page, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {page.page}
                        </Typography>
                      </TableCell>
                      <TableCell>{page.time}</TableCell>
                      <TableCell>{page.visitors.toLocaleString()}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <LinearProgress
                            variant="determinate"
                            value={page.engagement}
                            sx={{
                              width: 60,
                              mr: 1,
                              height: 8,
                              borderRadius: 4,
                              backgroundColor: '#e0e0e0',
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: '#faa61a',
                              },
                            }}
                          />
                          <Typography variant="body2">
                            {page.engagement}%
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Análisis geográfico */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, mb: 4 }}>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
                >
                  Top Countries
                </Typography>
                {fakeData.topCountries.map((country, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        mb: 1,
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {country.country}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {country.visitors.toLocaleString()} (
                        {country.percentage}%)
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={country.percentage}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#005984',
                        },
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
                >
                  Top Cities
                </Typography>
                {fakeData.topCities.map((city, index) => (
                  <Box key={index} sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        mb: 1,
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {city.city}, {city.country}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {city.visitors.toLocaleString()} ({city.percentage}%)
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={city.percentage}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#faa61a',
                        },
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Box>
        </Box>
      </motion.div>

      {/* Canales de adquisición */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography
              variant="h5"
              sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
            >
              Acquisition Channels Performance
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Channel</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Visitors</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Percentage</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      Conversion Rate
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fakeData.acquisitionChannels.map((channel, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {channel.channel}
                        </Typography>
                      </TableCell>
                      <TableCell>{channel.visitors.toLocaleString()}</TableCell>
                      <TableCell>{channel.percentage}%</TableCell>
                      <TableCell>
                        <Chip
                          label={`${channel.conversion}%`}
                          sx={{
                            backgroundColor:
                              channel.conversion > 10 ? '#4caf50' : '#ff9800',
                            color: 'white',
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Análisis de formularios */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, mb: 4 }}>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
                >
                  Form Analytics
                </Typography>
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="h4"
                    sx={{ color: '#005984', fontWeight: 600 }}
                  >
                    {fakeData.formAnalytics.totalSubmissions.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Total Form Submissions
                  </Typography>
                </Box>
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{ color: '#005984', fontWeight: 600 }}
                  >
                    {fakeData.formAnalytics.completionRate}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Completion Rate
                  </Typography>
                </Box>
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{ color: '#005984', fontWeight: 600 }}
                  >
                    {fakeData.formAnalytics.averageTimeToComplete}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Average Time to Complete
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 16px)' } }}>
            <Card>
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
                >
                  Top Job Titles
                </Typography>
                {fakeData.formAnalytics.topJobTitles.map((title, index) => (
                  <Box key={index} sx={{ mb: 1 }}>
                    <Chip
                      label={title}
                      sx={{
                        backgroundColor: '#f0f0f0',
                        color: '#333',
                        fontWeight: 500,
                        mr: 1,
                        mb: 1,
                      }}
                    />
                  </Box>
                ))}
                <Divider sx={{ my: 2 }} />
                <Typography
                  variant="h6"
                  sx={{ color: '#005984', mb: 2, fontWeight: 600 }}
                >
                  Company Size Distribution
                </Typography>
                {fakeData.formAnalytics.companySizes.map((size, index) => (
                  <Box key={index} sx={{ mb: 1 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        mb: 0.5,
                      }}
                    >
                      <Typography variant="body2">{size.size}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        {size.percentage}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={size.percentage}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: '#e0e0e0',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#005984',
                        },
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Box>
        </Box>
      </motion.div>

      {/* Eventos de interacción */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card>
          <CardContent>
            <Typography
              variant="h5"
              sx={{ color: '#005984', mb: 3, fontWeight: 600 }}
            >
              User Interaction Events
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
              {fakeData.userInteractions.map((interaction, index) => (
                <Box
                  key={index}
                  sx={{
                    flex: {
                      xs: '1 1 100%',
                      sm: '1 1 calc(50% - 12px)',
                      md: '1 1 calc(25% - 18px)',
                    },
                  }}
                >
                  <Paper
                    elevation={2}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      backgroundColor: '#f8f9fa',
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{ color: '#005984', fontWeight: 600, mb: 1 }}
                    >
                      {interaction.count.toLocaleString()}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500, mb: 1 }}>
                      {interaction.event}
                    </Typography>
                    <Chip
                      label={interaction.trend}
                      sx={{
                        backgroundColor: '#4caf50',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  </Paper>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default MarketingData;
