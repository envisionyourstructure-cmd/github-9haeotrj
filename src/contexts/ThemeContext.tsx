import React, { createContext, useContext, useState } from 'react';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: {
      primary: string;
      secondary: string;
      light: string;
      white: string;
    };
    grey: {
      light: string;
      medium: string;
      dark: string;
    };
    black: string;
    white: string;
  };
}

const darkColors = {
  primary: '#00CED1',
  secondary: '#60A5FA',
  background: '#0F172A',
  surface: '#1E293B',
  text: {
    primary: '#F8FAFC',
    secondary: '#CBD5E1',
    light: '#94A3B8',
    white: '#FFFFFF'
  },
  grey: {
    light: '#334155',
    medium: '#64748B',
    dark: '#475569'
  },
  black: '#000000',
  white: '#FFFFFF'
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode] = useState(true);
  
  const toggleDarkMode = () => {
    // Always dark mode for now
  };

  const colors = darkColors;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};