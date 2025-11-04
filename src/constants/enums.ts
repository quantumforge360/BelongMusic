export enum ChallengeDifficulty {
  EASY = "easy",
  MEDIUM = "medium",
  HARD = "hard",
}

export enum ControlType {
  PLAY_NEXT = "play_next",
  PLAY_PREVIOUS = "play_previous",
  PLAY = "play",
  PAUSE = "pause",
  SEEK_FORWARD = "seek_forward", // e.g. +10s
  SEEK_BACKWARD = "seek_backward", // e.g. -10s
}

export enum Queue {
  CHALLENGES_QUEUE = "challenges_queue",
  FAVORITE_QUEUE = "favorite_queue",
}
