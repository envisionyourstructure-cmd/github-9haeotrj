import React, { createContext, useContext, useState, useEffect } from 'react';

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

const lightColors = {
  primary: '#00CED1',
  secondary: '#1E3A8A',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: {
    primary: '#000000',
    secondary: '#4B5563',
    light: '#9CA3AF',
    white: '#FFFFFF'
  },
  grey: {
    light: '#F3F4F6',
    medium: '#6B7280',
    dark: '#374151'
  },
  black: '#000000',
  white: '#FFFFFF'
};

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
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('onNoticeTheme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('onNoticeTheme', newMode ? 'dark' : 'light');
  };

  const colors = isDarkMode ? darkColors : lightColors;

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