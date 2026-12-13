// what the user cares about, shared by all screens while the app is open

import { createContext, ReactNode, useContext, useState } from 'react';
import { Choice, MAX_WEIGHT, PreferenceId, Weights } from './ranking';

type PreferenceState = {
  choice: Choice;
  setChoice: (choice: Choice) => void;
  weights: Weights;
  setWeight: (id: PreferenceId, weight: number) => void;
};

const PreferenceContext = createContext<PreferenceState | null>(null);

const DEFAULT_WEIGHTS: Weights = {
  protein: 1,
  proteinPerBaht: 1,
  calories: 1,
  fat: 1,
  sugar: 1,
  sodium: 1,
};

export function PreferenceProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice>('protein');
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);

  function setWeight(id: PreferenceId, weight: number) {
    const clamped = Math.max(0, Math.min(MAX_WEIGHT, weight));
    setWeights((old) => ({ ...old, [id]: clamped }));
  }

  return (
    <PreferenceContext.Provider value={{ choice, setChoice, weights, setWeight }}>
      {children}
    </PreferenceContext.Provider>
  );
}

export function usePreferences(): PreferenceState {
  const state = useContext(PreferenceContext);
  if (!state) throw new Error('usePreferences has to be used inside PreferenceProvider');
  return state;
}
