import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'light' | 'dark' | 'laliga';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  animationsEnabled: boolean;
  toggleAnimations: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('laliga');
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('laliga-theme') as Theme;
    if (savedTheme) {
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        document.documentElement.setAttribute('data-theme', 'laliga');
    }
    
    const savedAnim = localStorage.getItem('laliga-anim');
    if (savedAnim !== null) setAnimationsEnabled(JSON.parse(savedAnim));
  }, []);

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('laliga-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleToggleAnimations = () => {
    setAnimationsEnabled(prev => {
      const newState = !prev;
      localStorage.setItem('laliga-anim', JSON.stringify(newState));
      return newState;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme: handleSetTheme, animationsEnabled, toggleAnimations: handleToggleAnimations }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};