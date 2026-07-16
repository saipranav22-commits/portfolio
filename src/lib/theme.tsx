'use client';
import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light' | 'amoled' | 'hacker';

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (t: Theme) => void;
  recruiterMode: boolean;
  setRecruiterMode: (b: boolean) => void;
  interviewMode: boolean;
  setInterviewMode: (b: boolean) => void;
}>({
  theme: 'dark',
  setTheme: () => {},
  recruiterMode: false,
  setRecruiterMode: () => {},
  interviewMode: false,
  setInterviewMode: () => {}
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [recruiterMode, setRecruiterModeState] = useState<boolean>(false);
  const [interviewMode, setInterviewModeState] = useState<boolean>(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved) {
      setTimeout(() => {
        setThemeState(saved);
        document.documentElement.setAttribute('data-theme', saved);
      }, 0);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    const savedRecruiter = localStorage.getItem('recruiterMode') === 'true';
    setRecruiterModeState(savedRecruiter);

    const savedInterview = localStorage.getItem('interviewMode') === 'true';
    setInterviewModeState(savedInterview);
  }, []);

  const apply = (t: Theme) => {
    document.documentElement.setAttribute('data-theme', t);
    setThemeState(t);
    localStorage.setItem('theme', t);
  };

  const applyRecruiter = (b: boolean) => {
    setRecruiterModeState(b);
    localStorage.setItem('recruiterMode', String(b));
    if (b) setInterviewModeState(false); // Exclusive toggle
  };

  const applyInterview = (b: boolean) => {
    setInterviewModeState(b);
    localStorage.setItem('interviewMode', String(b));
    if (b) setRecruiterModeState(false); // Exclusive toggle
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme: apply,
      recruiterMode,
      setRecruiterMode: applyRecruiter,
      interviewMode,
      setInterviewMode: applyInterview
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
