import React from 'react';
import Hero from '../components/home/Hero';
import FactSection from '../components/home/FactSection';
import HistoryOverview from '../components/home/HistoryOverview';
import MapPreview from '../components/home/MapPreview';
import StoryPreview from '../components/home/StoryPreview';
import StatisticsPreview from '../components/home/StatisticsPreview';
import ResourcesSection from '../components/home/ResourcesSection';

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <FactSection />
      <HistoryOverview />
      <MapPreview />
      <StatisticsPreview />
      <StoryPreview />
      <ResourcesSection />
    </div>
  );
};

export default HomePage;