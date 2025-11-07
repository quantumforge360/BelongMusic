import { MusicChallenge } from "../../src/types";
import { ChallengeDifficulty } from "src/constants/enums";

export const challengeList: MusicChallenge[] = [
  {
    id: "challenge-1",
    title: "All Night",
    artist: "Camo & Krooked",
    duration: 219,
    points: 150,
    thumbnail:
      "https://plus.unsplash.com/premium_photo-1664194584355-25196f114804?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3387",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/Camo-Krooked-All-Night.mp3",
    description: "Listen to this drum & bass classic to earn points",
    difficulty: ChallengeDifficulty.MEDIUM,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-2",
    title: "New Forms",
    artist: "Roni Size",
    duration: 464,
    points: 300,
    thumbnail:
      "https://plus.unsplash.com/premium_photo-1692608746964-574d57d18451?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1064",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/New-Forms-Roni+Size.mp3",
    description: "Complete this legendary track for bonus points",
    difficulty: ChallengeDifficulty.HARD,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-3",
    title: "Perfect",
    artist: "Ed Sheeran",
    duration: 464,
    points: 300,
    thumbnail:
      "https://pics.filmaffinity.com/ed_sheeran_perfect-262499921-large.jpg",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/New-Forms-Roni+Size.mp3",
    description: "Complete this legendary track for bonus points",
    difficulty: ChallengeDifficulty.HARD,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-4",
    title: "Love Story",
    artist: "Tailor Swift",
    duration: 219,
    points: 150,
    thumbnail:
      "https://m.media-amazon.com/images/I/71pW00OVVVL._AC_UF1000,1000_QL80_.jpg",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/Camo-Krooked-All-Night.mp3",
    description: "Complete this track",
    difficulty: ChallengeDifficulty.EASY,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-5",
    title: "Waka Waka",
    artist: "Shakira",
    duration: 464,
    points: 300,
    thumbnail:
      "https://m.media-amazon.com/images/M/MV5BYWFmMGY4OGItNzdiYi00ODYzLTg4NTgtZjEwOTVlMzA4NDkwXkEyXkFqcGc@._V1_.jpg",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/New-Forms-Roni+Size.mp3",
    description: "Complete this track",
    difficulty: ChallengeDifficulty.HARD,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-6",
    title: "Shape Of You",
    artist: "Ed Sheeran",
    duration: 219,
    points: 200,
    thumbnail:
      "https://www.theoldsavoy.co.uk/wp-content/uploads/2021/10/Ed-Sheeran-Shape-of-You-scaled.jpeg",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/Camo-Krooked-All-Night.mp3",
    description: "Complete this legendary track for bonus points",
    difficulty: ChallengeDifficulty.MEDIUM,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-7",
    title: "Cheap Thrills",
    artist: "Sean Paul",
    duration: 219,
    points: 150,
    thumbnail:
      "https://plus.unsplash.com/premium_photo-1664194584355-25196f114804?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3387",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/Camo-Krooked-All-Night.mp3",
    description: "Complete this track",
    difficulty: ChallengeDifficulty.EASY,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-8",
    title: "Waka Waka",
    artist: "Shakira",
    duration: 464,
    points: 300,
    thumbnail:
      "https://plus.unsplash.com/premium_photo-1671307118497-e15bbd67861c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/New-Forms-Roni+Size.mp3",
    description: "Complete this track",
    difficulty: ChallengeDifficulty.HARD,
    completed: false,
    progress: 0,
  },
  {
    id: "challenge-9",
    title: "Sapphire",
    artist: "Ed Sheeran",
    duration: 219,
    points: 150,
    thumbnail: "",
    audioUrl:
      "https://belong-dev-public2.s3.us-east-1.amazonaws.com/misc/Camo-Krooked-All-Night.mp3",
    description: "Complete this legendary track for bonus points",
    difficulty: ChallengeDifficulty.MEDIUM,
    completed: false,
    progress: 0,
  },
];
