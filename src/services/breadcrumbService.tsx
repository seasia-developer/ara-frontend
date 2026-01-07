// stores/breadcrumbStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface BreadcrumbState {
  values: number;
  setValues: (val: number) => void;
}

export const useBreadcrumbStore = create<BreadcrumbState>()(
  persist(
    (set) => ({
      values: 0, // default
      setValues: (val) => set({ values: val }),
    }),
    {
      name: 'breadcrumb-storage', // key in localStorage
    }
  )
);
