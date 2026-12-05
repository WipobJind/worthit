// what the user cares about, shared by all screens while the app is open

import { createContext, ReactNode, useContext, useState } from 'react';
import { PreferenceId } from './ranking';

type PreferenceState = {
  choice: PreferenceId;
  setChoice: (choice: PreferenceId) => void;
};

const PreferenceContext = createContext<PreferenceState | null>(null);

export function PreferenceProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<PreferenceId>('proteinPerBaht');

  return (
    <PreferenceContext.Provider value={{ choice, setChoice }}>
      {children}
    </PreferenceContext.Provider>
  );
}

export function usePreferences(): PreferenceState {
  const state = useContext(PreferenceContext);
  if (!state) throw new Error('usePreferences has to be used inside PreferenceProvider');
  return state;
}
