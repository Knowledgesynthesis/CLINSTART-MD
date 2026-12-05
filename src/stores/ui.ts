import { create } from 'zustand';

interface UiState {
  paletteOpen: boolean;
  setPalette: (open: boolean) => void;
}

export const useUi = create<UiState>()((set) => ({
  paletteOpen: false,
  setPalette: (open) => set({ paletteOpen: open }),
}));
