import React from 'react';
import { ReactElement } from 'react';
import {
  Timeline as TimelineIcon,
  AutoAwesome as AutoAwesomeIcon,
  Dashboard as DashboardIcon,
  IntegrationInstructions as IntegrationIcon,
  Security as SecurityIcon,
  Cloud as CloudIcon,
  Assessment as AssessmentIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import { Feature } from './types/types';

export const features: Feature[] = [
  {
    icon: React.createElement(TimelineIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Real-time Reporting',
    description:
      'Live dashboards and instant insights for immediate decision-making.',
    category: 'Analytics',
  },
  {
    icon: React.createElement(AutoAwesomeIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Automated Workflows',
    description:
      'Streamlined processes that reduce manual tasks and improve efficiency.',
    category: 'Automation',
  },
  {
    icon: React.createElement(DashboardIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Custom Dashboards',
    description:
      'Personalized views tailored to your specific needs and preferences.',
    category: 'Customization',
  },
  {
    icon: React.createElement(IntegrationIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'System Integration',
    description:
      'Seamless connectivity with your existing tools and platforms.',
    category: 'Integration',
  },
  {
    icon: React.createElement(SecurityIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Advanced Security',
    description:
      'Enterprise-grade security protocols to protect your sensitive data.',
    category: 'Security',
  },
  {
    icon: React.createElement(CloudIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud-based platform with 99.9% uptime guarantee.',
    category: 'Infrastructure',
  },
  {
    icon: React.createElement(AssessmentIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Predictive Analytics',
    description:
      'AI-driven insights to anticipate risks and optimize outcomes.',
    category: 'AI/ML',
  },
  {
    icon: React.createElement(SpeedIcon, {
      sx: { fontSize: 40, color: '#faa61a' },
    }),
    title: 'Performance Optimization',
    description: 'Lightning-fast processing and optimized user experience.',
    category: 'Performance',
  },
];
