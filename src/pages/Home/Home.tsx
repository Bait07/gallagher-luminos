import React from 'react';
import HeroSection from '../../components/Sections/HeroSection/HeroSection';
import ProductOverviewSection from '../../components/Sections/ProductOverviewSection/ProductOverviewSection';
import KeyFeaturesSection from '../../components/Sections/KeyFeaturesSection/KeyFeaturesSection';

const Home: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ProductOverviewSection />
      <KeyFeaturesSection />
    </>
  );
};

export default Home;
