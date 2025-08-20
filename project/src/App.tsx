import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';
import StatisticsPage from './pages/StatisticsPage';
import StoriesPage from './pages/StoriesPage';
import MapPage from './pages/MapPage';
import ResourcesPage from './pages/ResourcesPage';
import ArmedForcesPage from './pages/ArmedForcesPage';
import ScrollToTop from './components/utils/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/armed-forces" element={<ArmedForcesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;