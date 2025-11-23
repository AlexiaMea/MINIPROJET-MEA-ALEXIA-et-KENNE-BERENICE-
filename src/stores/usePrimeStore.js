import { create } from 'zustand';

const usePrimeStore = create((set) => ({
  number: null,
  showResult: false,

  setNumber: (num) =>
    set(() => ({
      number: num,
      showResult: true,       
    })),


  setShowResult: (value) => set({ showResult: value }),

  reset: () =>
    set(() => ({
      number: null,
      showResult: false,
    })),
}));

export { usePrimeStore };