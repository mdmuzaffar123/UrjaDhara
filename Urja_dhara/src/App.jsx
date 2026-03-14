import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Language from './components/Language';
import Footer from './components/Footer';
import About from './components/About';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ChatAssistant from './assistant/ChatAssistant';
import './App.css';
import './index.css';
import React, { useEffect } from 'react';

function App() {

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      console.error("AIzaSyDrvfxH_UzkAvdPs4TpKAq2MannpOBWJzo");
    }
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          
          <Navbar />
          <Language />

          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
            </Routes>

            <ChatAssistant />
          </div>

          <Footer />

        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;