'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext<{
  recruiterMode: boolean;
  setRecruiterMode: (b: boolean) => void;
  interviewMode: boolean;
  setInterviewMode: (b: boolean) => void;
}>({
  recruiterMode: false,
  setRecruiterMode: () => {},
  interviewMode: false,
  setInterviewMode: () => {}
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [recruiterMode, setRecruiterModeState] = useState<boolean>(false);
  const [interviewMode, setInterviewModeState] = useState<boolean>(false);

  useEffect(() => {
    // Enforce dark theme as the single source of truth at HTML element level
    document.documentElement.setAttribute('data-theme', 'dark');

    const savedRecruiter = localStorage.getItem('recruiterMode') === 'true';
    setRecruiterModeState(savedRecruiter);

    const savedInterview = localStorage.getItem('interviewMode') === 'true';
    setInterviewModeState(savedInterview);
  }, []);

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
