// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Dashboard from './Dashboard';
import VideoPredictor from './predict';
import CategoryBreakdown from './CategoryBreakdown';
import About from './About';
import Layout from './Layout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Home has its own layout already */}
        <Route path="/" element={<Home />} />

        {/* Other routes use the shared Layout */}
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/predict" element={<Layout><VideoPredictor /></Layout>} />
        <Route path="/breakdown" element={<Layout><CategoryBreakdown /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
