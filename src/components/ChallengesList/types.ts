import { MusicChallenge } from "src/types";

export interface ChallengesListProps {
  title?: string;
  subtitle?: string;
  challenges: MusicChallenge[];
  queueId: string;
  emptyListTitle?: string;
  emptyListSubtitle?: string;
}
