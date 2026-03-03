import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import TrendDiscoveryHub from './pages/TrendDiscoveryHub';
import ColorIntelligenceHub from './pages/ColorIntelligenceHub';
import MaterialIntelligenceLab from './pages/MaterialIntelligenceLab';
import AestheticDataLab from './pages/AestheticDataLab';
import GenerativeDesignAssistant from './pages/GenerativeDesignAssistant';
import MarketIntelli from './pages/MarketIntelli';
import FunctionalTrendProber from './pages/FunctionalTrendProber';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-indigo-500/30">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trend-discovery" element={<TrendDiscoveryHub />} />
          <Route path="/functional-trend-prober" element={<FunctionalTrendProber />} />
          <Route path="/color-intelligence" element={<ColorIntelligenceHub />} />
          <Route path="/material-intelligence" element={<MaterialIntelligenceLab />} />
          <Route path="/aesthetic-data" element={<AestheticDataLab />} />
          <Route path="/market-intelli" element={<MarketIntelli />} />
          <Route path="/generative-assistant" element={<GenerativeDesignAssistant />} />
        </Routes>
        <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>© 2026 TrendVision AI 系统中枢. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}
