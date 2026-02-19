import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppFloat from './components/WhatsAppFloat';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Home theme={theme} />
            <About theme={theme} />
            <Services theme={theme} />
            <Projects theme={theme} />
            <Contact theme={theme} />
          </main>
          <ChatBot theme={theme} />
          <Footer />
          <ScrollToTop />
          <WhatsAppFloat />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
