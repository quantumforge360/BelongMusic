import { MusicChallenge } from "src/types";

export interface ChallengeCardProps {
  challenge: MusicChallenge;
  onPlay: (challenge: MusicChallenge) => void;
  isPlaying?: boolean;
  isCurrentTrack?: boolean;
}
