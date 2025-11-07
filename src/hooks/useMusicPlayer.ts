/**
 * useMusicPlayer hook
 *
 * Integrates react-native-track-player with the application's Zustand stores
 * to provide a single place for playback control and state. The hook exposes
 * playback state, position/duration, convenience control methods, and a few
 * helper values used by the UI (loading, error, completion animation, points).
 *
 * Returned shape (UseMusicPlayerReturn):
 * - isPlaying: boolean
 * - currentTrack: MusicChallenge | undefined
 * - currentPosition: number
 * - duration: number
 * - play(track, trackList?, queueId?): Promise<void>
 * - pause(): Promise<void>
 * - seekTo(seconds: number): Promise<void>
 * - resume(): Promise<void>
 * - playOrResume(track): Promise<void>
 * - playNext(): void
 * - playPrevious(): void
 * - loading: boolean
 * - error: string | null
 * - showCompletionAnimation: boolean
 * - setShowCompletionAnimation: React.Dispatch<React.SetStateAction<boolean>>
 * - setPointsEarned: React.Dispatch<React.SetStateAction<number>>
 *
 * Side effects:
 * - Updates Zustand stores (current track, playback state, progress, completions)
 * - Adds points and marks challenges complete when playback reaches completion
 *
 * Example
 * ```ts
 * const { isPlaying, play, pause, currentTrack, currentPosition } = useMusicPlayer();
 * ```
 */
import { useCallback, useEffect, useRef, useState } from "react";
import TrackPlayer, {
  usePlaybackState,
  useProgress,
  Event,
  useTrackPlayerEvents,
  State,
  useActiveTrack,
} from "react-native-track-player";
import {
  useMusicStore,
  selectCurrentTrack,
  selectIsPlaying,
  selectChallenges,
} from "../stores/musicStore";
import { useUserStore } from "../stores/userStore";
import type { MusicChallenge, UseMusicPlayerReturn } from "../types";
import { useMusicQueue } from "src/stores/musicQueueStore";
import { toPlayerTrack } from "src/helpers/music";

export const useMusicPlayer = (): UseMusicPlayerReturn => {
  // TrackPlayer hooks
  const { state: playbackState } = usePlaybackState();
  const progress = useProgress(1000);
  const activeTrack = useActiveTrack();

  // Local state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Zustand store selectors
  const challengesList = useMusicStore(selectChallenges);
  const currentTrack = useMusicStore(selectCurrentTrack);
  const isPlaying = useMusicStore(selectIsPlaying);
  const setCurrentTrack = useMusicStore((state) => state.setCurrentTrack);
  const setIsPlaying = useMusicStore((state) => state.setIsPlaying);
  const setCurrentPosition = useMusicStore((state) => state.setCurrentPosition);
  const updateProgress = useMusicStore((state) => state.updateProgress);
  const showCompletionAnimation = useMusicStore(
    (state) => state.showCompletionAnimation
  );
  const setShowCompletionAnimation = useMusicStore(
    (state) => state.setShowCompletionAnimation
  );
  const setPointsEarned = useMusicStore((state) => state.setPointsEarned);
  const markChallengeComplete = useMusicStore(
    (state) => state.markChallengeComplete
  );

  const { activeQueueId, setActiveQueueId, setQueueLength, queueLength } =
    useMusicQueue();

  const addPoints = useUserStore((state) => state.addPoints);
  const completeChallenge = useUserStore((state) => state.completeChallenge);

  const queueOffset = useRef(0);

  useEffect(() => {
    setIsPlaying(playbackState === State.Playing);
  }, [playbackState, setIsPlaying]);

  /**
   * Track Progress and Completion Handler
   *
   * This effect manages:
   * 1. Updating current position in the track
   * 2. Calculating completion progress
   * 3. Handling challenge completion and rewards
   * 4. Triggering completion animation
   *
   */
  useEffect(() => {
    if (currentTrack && progress.position > 0) {
      // Update the current playback position in the store
      setCurrentPosition(progress.position);

      // Calculate the percentage of the track played
      const progressPercentage = (progress.position / progress.duration) * 100;

      /**
       * Track Completion Logic
       *
       * - When progressPercentage reaches 100(after rounding up), consider a track complete,
       *   making it user-friendly and tolerant to metadata inaccuracies.
       * - When the current track reaches completion and matches the active track:
       *   1. If not already marked complete, update progress, mark challenge complete, and award points.
       *   2. If the completion animation hasn't been shown, trigger it, display points earned, and auto-advance to the next track.
       */
      if (
        Math.round(progressPercentage) === 100 &&
        currentTrack.id === activeTrack?.id
      ) {
        // Award points and mark challenge complete only once
        if (!currentTrack.completed) {
          // Update progress in store
          updateProgress(currentTrack.id, progressPercentage);

          // Mark challenge as complete in both stores
          markChallengeComplete(currentTrack.id);
          completeChallenge(currentTrack.id);

          // Award points for completion
          addPoints(currentTrack.points);

          // Show completion animation and auto-advance to next track
          if (!showCompletionAnimation) {
            setPointsEarned(currentTrack.points);
            setShowCompletionAnimation(true);
          }
        }

        playNext();
      }
    }
  }, [
    progress,
    currentTrack,
    setCurrentPosition,
    updateProgress,
    markChallengeComplete,
    completeChallenge,
    addPoints,
    showCompletionAnimation,
    setShowCompletionAnimation,
  ]);

  const events = [Event.PlaybackError];

  // Handle track player events
  useTrackPlayerEvents(events, (event) => {
    if (event.type === Event.PlaybackError) {
      setError(`Playback error: ${event.message}`);
      setLoading(false);
      console.error(
        `[Music Player] Playback Error - Type: ${event.type}, Message: ${event.message}`
      );
    }
  });

  /**
   * Play a track. When provided with a trackList and queueId, this will
   * build and/or switch the TrackPlayer queue and play the selected track
   * from that list. If no list is provided, it will play/resume the single
   * track.
   *
   * @param {MusicChallenge} track - The challenge/track to play
   * @param {MusicChallenge[]=} trackList - Optional list used to construct the queue
   * @param {string=} queueId - Optional identifier for the queue (used to detect queue changes)
   * @returns {Promise<void>}
   */
  /**
   * Main play function that handles both single track and queue playback
   * Supports three scenarios:
   * 1. Playing a single track (without queue)
   * 2. Playing a track within a new queue
   * 3. Playing a track within an existing queue
   *
   * Queue Management:
   * - Creates circular queue for continuous playback
   * - Maintains queue state across playlist changes
   * - Handles queue position tracking
   */
  const play = useCallback(
    async (
      track: MusicChallenge,
      trackList?: MusicChallenge[],
      queueId?: string
    ) => {
      try {
        setLoading(true);
        setError(null);

        // Handle queue-based playback
        if (trackList && queueId) {
          // Find selected track's position in queue
          const challengeIndex = trackList.findIndex(
            (challenge) => challenge.id === track.id
          );

          // Guard against invalid track selection
          if (challengeIndex === -1) return;

          // Check if we're switching to a different queue
          const isChangingQueue = queueId !== activeQueueId;

          if (isChangingQueue) {
            const beforeTracks: MusicChallenge[] = trackList.slice(
              0,
              challengeIndex
            );
            const afterTracks: MusicChallenge[] = trackList.slice(
              challengeIndex + 1
            );

            // Reset track
            await TrackPlayer.reset();

            // Create the new queue
            await TrackPlayer.add(toPlayerTrack(track));
            await TrackPlayer.add(toPlayerTrack(afterTracks));
            await TrackPlayer.add(toPlayerTrack(beforeTracks));

            // Start playback
            await TrackPlayer.play();

            queueOffset.current = challengeIndex;

            setActiveQueueId(queueId);
            setQueueLength(trackList.length);
          } else {
            if (queueOffset.current === challengeIndex && isPlaying) {
              // Start playback
              await TrackPlayer.play();
            } else {
              const nextTrackIndex =
                challengeIndex - queueOffset.current < 0
                  ? trackList.length + challengeIndex - queueOffset.current
                  : challengeIndex - queueOffset.current;

              try {
                await TrackPlayer.skip(nextTrackIndex, 0);

                // Start playback
                await TrackPlayer.play();
              } catch (skipError) {
                console.error(
                  "[Music Player] Failed to skip to track:",
                  skipError
                );
              }

              queueOffset.current = nextTrackIndex;
            }
          }
        } else {
          await playOrResume(track);
        }

        setCurrentTrack(track);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Playback failed";
        setError(errorMessage);
        console.error("[Music Player] TrackPlayer error:", err);
      } finally {
        setLoading(false);
      }
    },
    [setCurrentTrack, isPlaying, activeQueueId]
  );

  /**
   * Pause the player.
   * @returns {Promise<void>}
   */
  const pause = useCallback(async () => {
    console.log("[Music Player] Attempting to pause playback");

    try {
      await TrackPlayer.pause();
    } catch (err) {
      console.error("[Music Player] Failed to pause playback:", err);
    }
  }, []);

  /**
   * Skip forwards or backwards in the current queue.
   * @param {1 | -1} direction - 1 to skip forward, -1 to skip backward
   * @returns {Promise<void>}
   */
  /**
   * Internal track skipping logic
   * Handles circular queue navigation and state synchronization
   *
   * @param direction - 1 for next track, -1 for previous track
   *
   * Implementation details:
   * 1. Gets current track index
   * 2. Calculates new index with circular wrapping
   * 3. Updates current track in store
   * 4. Triggers track player skip
   */
  const skipTrack = useCallback(
    async (direction: 1 | -1) => {
      try {
        // Get current position in queue
        const currentIndex = await TrackPlayer.getActiveTrackIndex();
        console.log("[Music Player] Current track index:", currentIndex);

        if (currentIndex != undefined) {
          // Calculate new index with circular wrapping
          // Adding queueLength before modulo handles negative indices
          const newIndex =
            (currentIndex + direction + queueLength) % queueLength;

          // Get track details from player
          const track = await TrackPlayer.getTrack(newIndex);

          if (track) {
            // Find corresponding challenge in our data
            const challenge = challengesList.find(
              (challengeItem) => challengeItem.id === track.id
            );

            // Update app state if challenge found
            if (challenge) setCurrentTrack(challenge);

            // Tell track player to skip to new position
            await TrackPlayer.skip(newIndex, 0);

            await TrackPlayer.play();
          }
        }
      } catch (err) {
        console.error("[Music Player] Failed to skip track:", err);
      }
    },
    [queueLength, challengesList, setCurrentTrack]
  );

  /** Play next track in queue. */
  const playNext = useCallback(() => skipTrack(1), [skipTrack]);

  /** Play previous track in queue. */
  const playPrevious = useCallback(() => skipTrack(-1), [skipTrack]);

  /**
   * Seek playback to a specific time (in seconds).
   * @param {number} seconds - Time in seconds to seek to
   * @returns {Promise<void>}
   */
  const seekTo = useCallback(async (seconds: number) => {
    try {
      await TrackPlayer.seekTo(seconds);
    } catch (err) {
      console.error("[Music Player] Failed to seek to position:", err);
    }
  }, []);

  /**
   * Resume playback (alias for TrackPlayer.play).
   * @returns {Promise<void>}
   */
  const resume = useCallback(async () => {
    try {
      await TrackPlayer.play();
    } catch (err) {
      console.error("[Music Player] Failed to resume playback:", err);
    }
  }, []);

  /**
   * Play a track or resume the same track if it is currently loaded but paused.
   * - If the same track is already playing, this is a no-op.
   * - If the same track is loaded but paused, the player will resume.
   * - If a different track is requested, the TrackPlayer queue is reset and
   *   the new track is played.
   *
   * @param {MusicChallenge} track - Track to play or resume
   * @returns {Promise<void>}
   */
  /**
   * Smart play/resume function that optimizes track playback
   * Implements intelligent playback control with three scenarios:
   *
   * 1. Same track playing: No-op to avoid interruption
   * 2. Same track paused: Resume playback
   * 3. Different track: Reset player and start new track
   *
   * This approach minimizes unnecessary track reloading and
   * provides seamless playback experience.
   */
  const playOrResume = useCallback(
    async (track: MusicChallenge) => {
      try {
        // Scenario 1: Same track is already playing
        if (currentTrack?.id === track.id && isPlaying) {
          console.log(
            "[Music Player] Track already playing, ignoring playOrResume request"
          );
          return;
        }

        // Scenario 2: Same track is loaded but paused
        if (currentTrack?.id === track.id && !isPlaying) {
          await resume();
          return;
        }

        // Scenario 3: Different track - need full reset and play
        await TrackPlayer.reset();
        await TrackPlayer.add(toPlayerTrack(track));
        await TrackPlayer.play();
      } catch (error) {
        console.error("[Music Player] Failed to play or resume track:", error);
      }
    },
    [currentTrack, isPlaying]
  );

  return {
    isPlaying,
    currentTrack,
    currentPosition: progress.position,
    duration: progress.duration,
    play,
    pause,
    seekTo,
    resume,
    playOrResume,
    playNext,
    playPrevious,
    loading,
    error,
  };
};
