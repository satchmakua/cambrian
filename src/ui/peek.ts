/**
 * The young one being looked at in the breeder's litter (under the pointer, or reached
 * with the keyboard), so the stat card can show what choosing it would change. A store of
 * its own: only the card listens, and the stage is not drawn again for it.
 */
import { create } from 'zustand';
import type { Genome } from '../engine/genome';

/** The young one looked at, if any. */
export const usePeek = create<{ young: Genome | null; look: (g: Genome | null) => void }>(
  (set) => ({
    young: null,
    look: (young) => set({ young }),
  }),
);
