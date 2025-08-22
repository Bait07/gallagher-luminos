import React from 'react';
import { ReactElement } from 'react';
import {
  Analytics as AnalyticsIcon,
  Public as PublicIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import { Benefit } from './types/types';

export const benefits: Benefit[] = [
  {
    icon: React.createElement(AnalyticsIcon, {
      sx: { fontSize: 60, color: '#005984' },
    }),
    title: 'Data-driven Insights',
    description:
      'Advanced analytics and reporting capabilities that provide actionable insights for better decision-making and risk management strategies.',
  },
  {
    icon: React.createElement(SpeedIcon, {
      sx: { fontSize: 60, color: '#005984' },
    }),
    title: 'Efficiency in Claims Handling',
    description:
      'Streamlined workflows and automated processes that reduce processing time and improve accuracy in claims management.',
  },
  {
    icon: React.createElement(PublicIcon, {
      sx: { fontSize: 60, color: '#005984' },
    }),
    title: 'Global Accessibility & Scalability',
    description:
      'Cloud-based platform accessible from anywhere, designed to scale with your business growth and global operations.',
  },
];
