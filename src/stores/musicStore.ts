// Zustand store for music playback and challenges
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MusicChallenge } from "../types";
import { challengeList } from "../../assets/data/challengeList";

interface MusicStore {
  // State
  challenges: MusicChallenge[];
  currentTrack: MusicChallenge | null;
  isPlaying: boolean;
  currentPosition: number;
  showCompletionAnimation: boolean;
  pointsEarned: number;

  // Actions
  loadChallenges: () => void;
  setCurrentTrack: (track: MusicChallenge | null) => void;
  updateProgress: (challengeId: string, progress: number) => void;
  markChallengeComplete: (challengeId: string) => void;
  setIsPlaying: (playing: boolean) => void;
  setCurrentPosition: (position: number) => void;
  updateFavorites: (id: string) => void;
  setShowCompletionAnimation: (show: boolean) => void;
  setPointsEarned: (points: number) => void;
}

export const useMusicStore = create<MusicStore>()(
  persist(
    (set, get) => ({
      // Initial state
      challenges: challengeList,
      currentTrack: null,
      isPlaying: false,
      currentPosition: 0,
      showCompletionAnimation: false,
      pointsEarned: 0,

      // Actions
      loadChallenges: () => {
        set({ challenges: challengeList });
      },

      setCurrentTrack: (track: MusicChallenge | null) => {
        set({ currentTrack: track });
      },

      updateFavorites: (challengeId: string) => {
        set((state) => ({
          challenges: state.challenges.map((challenge) =>
            challenge.id === challengeId
              ? { ...challenge, isFavorite: !challenge.isFavorite }
              : challenge
          ),
          currentTrack: state.currentTrack
            ? {
                ...state.currentTrack,
                isFavorite: !state.currentTrack.isFavorite,
              }
            : undefined,
        }));
      },

      updateProgress: (challengeId: string, progress: number) => {
        set((state) => ({
          challenges: state.challenges.map((challenge) =>
            challenge.id === challengeId
              ? { ...challenge, progress: Math.min(progress, 100) }
              : challenge
          ),
        }));
      },

      markChallengeComplete: (challengeId: string) => {
        set((state) => ({
          challenges: state.challenges.map((challenge) =>
            challenge.id === challengeId
              ? {
                  ...challenge,
                  completed: true,
                  progress: 100,
                  completedAt: new Date().toISOString(),
                }
              : challenge
          ),
        }));
      },

      setIsPlaying: (playing: boolean) => {
        set({ isPlaying: playing });
      },

      setCurrentPosition: (position: number) => {
        set({ currentPosition: position });
      },

      setPointsEarned: (points: number) => {
        set({ pointsEarned: points });
      },
      setShowCompletionAnimation: (show: boolean) => {
        set({ showCompletionAnimation: show });
      },
    }),
    {
      name: "music-store",
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist challenges, not playback state
      partialize: (state) => ({
        challenges: state.challenges,
      }),
    }
  )
);

// Selector functions for performance
export const selectCurrentTrack = (state: MusicStore) => state.currentTrack;
export const selectIsPlaying = (state: MusicStore) => state.isPlaying;
export const selectChallenges = (state: MusicStore) => state.challenges;
