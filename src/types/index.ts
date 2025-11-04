// TypeScript type definitions for MusicRewards app

import { ImageSourcePropType } from "react-native";
import { ChallengeDifficulty } from "src/constants/enums";

export type ChallengeDifficultyType = ChallengeDifficulty;

export interface MusicChallenge {
  id: string;
  title: string;
  artist: string;
  duration: number; // in seconds
  points: number;
  thumbnail: ImageSourcePropType;
  audioUrl: string;
  imageUrl?: string;
  description: string;
  difficulty: ChallengeDifficultyType;
  completed: boolean;
  progress: number; // 0-100
  completedAt?: string;
  isFavorite?: boolean;
}

export interface PointsCounterConfig {
  totalPoints: number;
  durationSeconds: number;
  challengeId: string;
}

export interface UseMusicPlayerReturn {
  isPlaying: boolean;
  currentTrack: MusicChallenge | null;
  currentPosition: number;
  duration: number;
  play: (
    track: MusicChallenge,
    trackList?: MusicChallenge[],
    queueId?: string
  ) => Promise<void>;
  pause: () => void;
  resume: () => void;
  playOrResume: (track: MusicChallenge) => Promise<void>;
  playNext: () => Promise<void>;
  playPrevious: () => Promise<void>;
  seekTo: (seconds: number) => void;
  loading: boolean;
  error: string | null;
}

export interface UsePointsCounterReturn {
  currentPoints: number;
  pointsEarned: number;
  progress: number; // 0-100
  isActive: boolean;
  startCounting: (config: PointsCounterConfig) => void;
  stopCounting: () => void;
  resetProgress: () => void;
}

export interface UseChallengesReturn {
  challenges: MusicChallenge[];
  completedChallenges: string[];
  loading: boolean;
  error: string | null;
  refreshChallenges: () => Promise<void>;
  completeChallenge: (challengeId: string) => Promise<void>;
}
