import { create } from "zustand";
const counterStore = (set, get) => ({
    count: 0,
    increment: () => set((state) => ({count: state.count + 1})),
    decrement: () => set((state) => ({count: state.count - 1})),
    reset: () => set({count: 0}) });
const useCounterStore = create(counterStore);
export default useCounterStore;

