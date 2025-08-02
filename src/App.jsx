import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Welcome from './pages/Welcome';
import WhoWeAre from './pages/WhoWeAre';
import LearningFramework from './pages/LearningFramework';
import AdmissionInfo from './pages/AdmissionInfo';
import SchoolLife from './pages/SchoolLife';
import DigitalSmartTools from './pages/DigitalSmartTools';
import ParentCommunity from './pages/ParentCommunity';
import Newsroom from './pages/Newsroom';
import GetInTouch from './pages/GetInTouch';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/learning-framework" element={<LearningFramework />} />
            <Route path="/admission-info" element={<AdmissionInfo />} />
            <Route path="/school-life" element={<SchoolLife />} />
            <Route path="/digital-smart-tools" element={<DigitalSmartTools />} />
            <Route path="/parent-community" element={<ParentCommunity />} />
            <Route path="/newsroom" element={<Newsroom />} />
            <Route path="/get-in-touch" element={<GetInTouch />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;