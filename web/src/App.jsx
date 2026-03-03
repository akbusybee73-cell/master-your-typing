
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import { Toaster } from '@/components/ui/toaster';
import HomePage from './pages/HomePage.jsx';
import { SoundProvider } from './contexts/SoundContext.jsx';

function App() {
  return (
    <SoundProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <Toaster />
      </Router>
    </SoundProvider>
  );
}

export default App;
