import { create } from 'zustand';

interface GoldState {
  liveGoldData: any;

  setLiveGoldData: (data: any) => void;
}

export const useStore = create<GoldState>(set => ({
  liveGoldData: null,

  setLiveGoldData: data =>
    set({
      liveGoldData: data,
    }),
}));
