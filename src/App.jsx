import React from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import ContactForm from './components/ContactForm';
import Quotes from './components/Quotes';
import Stats from './components/Stats';
import './App.css';

function App() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <motion.nav 
        className="navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="navbar-logo">Cancer Awareness</div>
        <ul className="navbar-links">
          <li><a onClick={() => scrollToSection('hero')}>Home</a></li>
          <li><a onClick={() => scrollToSection('stats')}>Impact</a></li>
          <li><a onClick={() => scrollToSection('quotes')}>Inspiration</a></li>
          <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
        </ul>
      </motion.nav>
      
      <div id="hero">
        <Hero />
      </div>
      <div id="stats">
        <Stats />
      </div>
      <div id="quotes">
        <Quotes />
      </div>
      <div id="contact">
        <ContactForm />
      </div>
      
      <footer className="footer">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="footer-links">
            <a href="#">About Us</a>
            <a href="#">Resources</a>
            <a href="#">Get Involved</a>
            <a href="#">Privacy Policy</a>
          </div>
          <p>&copy; 2025 Cancer Awareness & Support. All rights reserved.</p>
        </motion.div>
      </footer>
    </div>
  );
}

export default App;
