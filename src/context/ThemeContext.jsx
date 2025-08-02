import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

const themes = {
  green: {
    primary: 'text-green-600',
    primaryDark: 'text-green-800',
    bgPrimary: 'bg-green-600',
    bgPrimaryLight: 'bg-green-100',
    borderPrimary: 'border-green-600',
    focusRing: 'focus:ring-green-500',
    gradient: 'from-green-400 to-green-600'
  },
  blue: {
    primary: 'text-blue-600',
    primaryDark: 'text-blue-800',
    bgPrimary: 'bg-blue-600',
    bgPrimaryLight: 'bg-blue-100',
    borderPrimary: 'border-blue-600',
    focusRing: 'focus:ring-blue-500',
    gradient: 'from-blue-400 to-blue-600'
  },
  purple: {
    primary: 'text-purple-600',
    primaryDark: 'text-purple-800',
    bgPrimary: 'bg-purple-600',
    bgPrimaryLight: 'bg-purple-100',
    borderPrimary: 'border-purple-600',
    focusRing: 'focus:ring-purple-500',
    gradient: 'from-purple-400 to-purple-600'
  },
  red: {
    primary: 'text-red-600',
    primaryDark: 'text-red-800',
    bgPrimary: 'bg-red-600',
    bgPrimaryLight: 'bg-red-100',
    borderPrimary: 'border-red-600',
    focusRing: 'focus:ring-red-500',
    gradient: 'from-red-400 to-red-600'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('green');

  const theme = themes[currentTheme];

  return (
    <ThemeContext.Provider value={{ theme, currentTheme, setCurrentTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};