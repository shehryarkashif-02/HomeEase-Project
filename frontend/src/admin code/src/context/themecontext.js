import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('adminTheme');
    return savedTheme || 'light';
  });

  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    const saved = localStorage.getItem('adminAnimations');
    return saved ? JSON.parse(saved) : true;
  });

  const themes = {
    light: {
      primary: '#3b82f6',
      secondary: '#10b981',
      background: '#f8fafc',
      card: '#ffffff',
      text: '#1f2937',
      border: '#e5e7eb',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    },
    dark: {
      primary: '#60a5fa',
      secondary: '#34d399',
      background: '#111827',
      card: '#1f2937',
      text: '#f9fafb',
      border: '#374151',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    },
    blue: {
      primary: '#2563eb',
      secondary: '#0ea5e9',
      background: '#eff6ff',
      card: '#ffffff',
      text: '#1e3a8a',
      border: '#bfdbfe',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    },
    green: {
      primary: '#059669',
      secondary: '#10b981',
      background: '#f0fdf4',
      card: '#ffffff',
      text: '#064e3b',
      border: '#bbf7d0',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    }
  };

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('adminTheme', theme);
    localStorage.setItem('adminAnimations', JSON.stringify(animationsEnabled));
    
    // Apply to document
    document.documentElement.setAttribute('data-theme', theme);
    document.body.style.setProperty('--animations', animationsEnabled ? 'enabled' : 'disabled');
    
    // Apply theme colors
    const currentTheme = themes[theme];
    Object.entries(currentTheme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }, [theme, animationsEnabled]);

  const toggleTheme = (newTheme) => {
    if (themes[newTheme]) {
      setTheme(newTheme);
    }
  };

  const toggleAnimations = () => {
    setAnimationsEnabled(!animationsEnabled);
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      currentTheme: themes[theme],
      animationsEnabled,
      toggleTheme,
      toggleAnimations,
      availableThemes: Object.keys(themes)
    }}>
      {children}
    </ThemeContext.Provider>
  );
};