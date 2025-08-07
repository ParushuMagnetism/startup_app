import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedJobs from './components/FeaturedJobs';
import FeaturedStartups from './components/FeaturedStartups';
import Footer from './components/Footer';
import JobBoard from './pages/JobBoard';
import StartupDashboard from './pages/StartupDashboard';
import CandidateDashboard from './pages/CandidateDashboard';
import AuthModal from './components/AuthModal';
import { AuthProvider } from './context/AuthContext';

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <FeaturedStartups />
    </>
  );
}

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authType, setAuthType] = useState<'login' | 'signup'>('login');

  const openAuthModal = (type: 'login' | 'signup') => {
    setAuthType(type);
    setIsAuthModalOpen(true);
  };

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar onAuthClick={openAuthModal} />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/jobs" element={<JobBoard />} />
            <Route path="/startup-dashboard" element={<StartupDashboard />} />
            <Route path="/candidate-dashboard" element={<CandidateDashboard />} />
          </Routes>

          <Footer />
          
          <AuthModal 
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            type={authType}
            onSwitchType={setAuthType}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;