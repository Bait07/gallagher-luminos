import { ReactElement } from 'react';

export interface KeyFeaturesSectionProps {}

export interface Feature {
  icon: ReactElement;
  title: string;
  description: string;
  category: string;
}
