import { create } from "zustand";
import type { Song } from "@/services/audiusApi";

interface PlayerState {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  playSong: (song: Song, queue?: Song[]) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  playNext: () => void;
  playPrevious: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  queue: [],
  isPlaying: false,

  playSong: (song, queue) =>
    set((state) => ({
      currentSong: song,
      queue: queue ?? state.queue,
      isPlaying: true,
    })),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setIsPlaying: (playing) => set({ isPlaying: playing }),

  playNext: () => {
    const { currentSong, queue } = get();
    if (!currentSong || queue.length === 0) return;
    const index = queue.findIndex((s) => s.id === currentSong.id);
    const nextSong = queue[(index + 1) % queue.length];
    set({ currentSong: nextSong, isPlaying: true });
  },

  playPrevious: () => {
    const { currentSong, queue } = get();
    if (!currentSong || queue.length === 0) return;
    const index = queue.findIndex((s) => s.id === currentSong.id);
    const prevSong = queue[(index - 1 + queue.length) % queue.length];
    set({ currentSong: prevSong, isPlaying: true });
  },
}));
