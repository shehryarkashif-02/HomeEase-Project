// context/ThemeContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('adminTheme');
    return savedTheme || 'light';
  });

  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    const saved = localStorage.getItem('animationsEnabled');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('adminTheme', theme);
    localStorage.setItem('animationsEnabled', JSON.stringify(animationsEnabled));
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.setProperty('--animations', animationsEnabled ? 'enabled' : 'disabled');
  }, [theme, animationsEnabled]);

  const themes = {
    light: {
      primary: '#3b82f6',
      secondary: '#10b981',
      background: '#f8fafc',
      card: '#ffffff',
      text: '#1f2937',
      border: '#e5e7eb'
    },
    dark: {
      primary: '#60a5fa',
      secondary: '#34d399',
      background: '#111827',
      card: '#1f2937',
      text: '#f9fafb',
      border: '#374151'
    },
    blue: {
      primary: '#2563eb',
      secondary: '#0ea5e9',
      background: '#eff6ff',
      card: '#ffffff',
      text: '#1e3a8a',
      border: '#bfdbfe'
    },
    green: {
      primary: '#059669',
      secondary: '#10b981',
      background: '#f0fdf4',
      card: '#ffffff',
      text: '#064e3b',
      border: '#bbf7d0'
    }
  };

  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
  };

  const toggleAnimations = () => {
    setAnimationsEnabled(!animationsEnabled);
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      themes: themes[theme],
      animationsEnabled,
      toggleTheme,
      toggleAnimations,
      availableThemes: Object.keys(themes)
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: animationsEnabled ? 0.3 : 0 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </ThemeContext.Provider>
  );
};