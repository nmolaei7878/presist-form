import { Row } from '@/app/(step)/_shared/types/row';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type WizardState = {
  step1: Row[];
  step2: Row[];
  step3: Row[];
  hasHydrated: boolean;

  setStepData: (step: 1 | 2 | 3, data: Row[]) => void;
  setHasHydrated: () => void;
  reset: () => void;
};

const initialState = {
  step1: [],
  step2: [],
  step3: [],
  hasHydrated: false,
};

export const useWizardStore = create<WizardState>()(
  persist(
    (set) => ({
      ...initialState,

      setStepData: (step, data) =>
        set({ [`step${step}`]: data } as Partial<WizardState>),

      setHasHydrated: () => set({ hasHydrated: true }),

      reset: () => {
        set({ ...initialState });

        if (typeof window !== 'undefined') {
          localStorage.removeItem('wizard-storage');
        }
      },
    }),
    {
      name: 'wizard-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated();
      },
    }
  )
);
