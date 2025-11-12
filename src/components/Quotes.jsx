import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Quotes.css';

const fallbackQuotes = [
  {
    content: "Hope is the only thing stronger than fear.",
    author: "Suzanne Collins"
  },
  {
    content: "Courage doesn't always roar. Sometimes courage is the quiet voice at the end of the day saying, 'I will try again tomorrow.'",
    author: "Mary Anne Radmacher"
  },
  {
    content: "You never know how strong you are until being strong is your only choice.",
    author: "Bob Marley"
  },
  {
    content: "The human spirit is stronger than anything that can happen to it.",
    author: "C.C. Scott"
  },
  {
    content: "Every day may not be good, but there's something good in every day.",
    author: "Alice Morse Earle"
  },
  {
    content: "Strength doesn't come from what you can do. It comes from overcoming the things you once thought you couldn't.",
    author: "Rikki Rogers"
  }
];

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useFallback, setUseFallback] = useState(false);

  const getRandomFallbackQuote = () => {
    return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
  };

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    
    // If we're using fallback, just show a fallback quote
    if (useFallback) {
      setTimeout(() => {
        setQuote(getRandomFallbackQuote());
        setLoading(false);
      }, 300);
      return;
    }

    try {
      const response = await fetch('https://api.quotable.io/random?tags=inspirational', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        }
      });
      
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      setQuote(data);
      setLoading(false);
    } catch (err) {
      console.error('Quote API error:', err);
      // Use fallback quotes if API fails
      setUseFallback(true);
      setQuote(getRandomFallbackQuote());
      setError(null); // Don't show error, just use fallback
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <section className="quotes-section">
      <div className="quotes-container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Daily Inspiration
        </motion.h2>
        
        <AnimatePresence mode="wait">
          {loading && (
            <motion.p 
              className="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Loading quote...
            </motion.p>
          )}
          
          {error && (
            <motion.p 
              className="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Unable to load quote. Please try again.
            </motion.p>
          )}
          
          {quote && !loading && (
            <motion.div 
              className="quote-card"
              key={quote.content}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="quote-icon">💭</div>
              <p className="quote-text">"{quote.content}"</p>
              <p className="quote-author">— {quote.author}</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button 
          onClick={fetchQuote} 
          className="refresh-btn" 
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? 'Loading...' : '✨ Get New Quote'}
        </motion.button>
      </div>
    </section>
  );
}

export default Quotes;
