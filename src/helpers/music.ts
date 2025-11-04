import { AddTrack } from "react-native-track-player";
import { ChallengeDifficulty } from "src/constants/enums";
import { THEME } from "src/constants/theme";
import { MusicChallenge } from "src/types";

export function toPlayerTrack(
  input: MusicChallenge | MusicChallenge[]
): AddTrack[] {
  const convert = (track: MusicChallenge): AddTrack => ({
    id: track.id,
    url: track.audioUrl,
    title: track.title,
    artist: track.artist,
    duration: track.duration,
    artwork: track.thumbnail || track.imageUrl,
  });

  if (Array.isArray(input)) {
    return input.map(convert);
  }

  return [convert(input)];
}

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
};

export const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case ChallengeDifficulty.EASY:
      return THEME.colors.secondary;
    case ChallengeDifficulty.MEDIUM:
      return THEME.colors.accent;
    case ChallengeDifficulty.HARD:
      return THEME.colors.primary;
    default:
      return THEME.colors.text.secondary;
  }
};

export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};
