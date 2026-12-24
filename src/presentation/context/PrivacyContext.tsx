import { createContext, useContext, useState, type ReactNode } from 'react';

interface PrivacyContextValue {
  privacyMode: boolean;
  togglePrivacyMode: () => void;
  setPrivacyMode: (value: boolean) => void;
}

const PrivacyContext = createContext<PrivacyContextValue | null>(null);

export const PrivacyProvider = ({ children }: { children: ReactNode }) => {
  // Siempre inicia en true cada vez que se abre o reinicia la app
  const [privacyMode, setPrivacyMode] = useState<boolean>(true);

  const togglePrivacyMode = () => {
    setPrivacyMode((prev) => !prev);
  };

  return (
    <PrivacyContext.Provider value={{ privacyMode, togglePrivacyMode, setPrivacyMode }}>
      {children}
    </PrivacyContext.Provider>
  );
};

export const usePrivacy = (): PrivacyContextValue => {
  const ctx = useContext(PrivacyContext);
  if (!ctx) {
    throw new Error('usePrivacy debe usarse dentro de PrivacyProvider');
  }
  return ctx;
};
