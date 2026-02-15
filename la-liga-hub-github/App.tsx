import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import Home from './pages/Home';
import Matches from './pages/Matches';
import Standings from './pages/Standings';
import Stats from './pages/Stats';
import Teams from './pages/Teams';
import TeamDetail from './pages/TeamDetail';
import Settings from './pages/Settings';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { SeasonProvider } from './context/SeasonContext';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  // Simple state for splash screen
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <SeasonProvider>
            <AnimatePresence>
                {showSplash && <LandingPage onEnter={() => setShowSplash(false)} />}
            </AnimatePresence>
            {!showSplash && (
                <Router>
                    <Layout>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/matches" element={<Matches />} />
                            <Route path="/standings" element={<Standings />} />
                            <Route path="/teams" element={<Teams />} />
                            <Route path="/teams/:id" element={<TeamDetail />} />
                            <Route path="/stats" element={<Stats />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </Layout>
                </Router>
            )}
        </SeasonProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;