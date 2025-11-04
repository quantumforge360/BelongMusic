import { router } from "expo-router";
import React from "react";
import { FlatList, View } from "react-native";
import { useMusicPlayer } from "src/hooks/useMusicPlayer";
import {
  selectCurrentTrack,
  selectIsPlaying,
  useMusicStore,
} from "src/stores/musicStore";
import { MusicChallenge } from "src/types";
import { ChallengeCard } from "../ChallengeCard";
import Separator from "../Separator";
import { styles } from "./styles";
import { ChallengesListProps } from "./types";
import Header from "../Header";
import EmptyCard from "../EmptyCard";
import { defaultStyles } from "src/styles";

/**
 * ChallengesList
 *
 * Renders a scrollable list of music challenges. Each item is displayed
 * using `ChallengeCard`. When an item is selected the list will request
 * playback via the `useMusicPlayer` hook and then navigate to the player
 * modal screen.
 *
 * Props (see `ChallengesListProps` in `./types`):
 * - title / subtitle: Optional header texts rendered above the list
 * - challenges: array of `MusicChallenge` items to render
 * - queueId: an identifier for the queue used to build the TrackPlayer queue
 * - emptyListTitle / emptyListSubtitle: texts shown when the list is empty
 */
const ChallengesList: React.FC<ChallengesListProps> = ({
  title,
  subtitle,
  challenges,
  queueId,
  emptyListTitle,
  emptyListSubtitle,
}) => {
  const isPlaying = useMusicStore(selectIsPlaying);
  const currentTrack = useMusicStore(selectCurrentTrack);

  const { play } = useMusicPlayer();

  /**
   * Attempt to play the selected challenge.
   * - Calls the `play` method from the music player hook providing the
   *   full challenges list and queueId so the underlying TrackPlayer queue
   *   can be constructed/updated.
   * - On success navigates to the player modal.
   */
  const handlePlayChallenge = async (challenge: MusicChallenge) => {
    try {
      await play(challenge, challenges, queueId);
      // Navigate to player modal after starting playback
      router.push("/(modals)/player");
    } catch (error) {
      // Surface an error to the console — the UI handles most errors via the player hook
      console.error("Failed to play challenge:", error);
    }
  };

  // Renders a single ChallengeCard for the FlatList
  const renderChallenge = ({ item }: { item: MusicChallenge }) => (
    <ChallengeCard
      challenge={item}
      onPlay={handlePlayChallenge}
      isPlaying={isPlaying}
      isCurrentTrack={currentTrack?.id === item.id}
    />
  );

  // Optional header renderer — only shows when title/subtitle provided
  const renderHeader = () => {
    return title || subtitle ? (
      <Header title={title} subtitle={subtitle} />
    ) : null;
  };

  // Renderer used when the challenges array is empty
  const renderEmptyCard = () => {
    return (
      <View style={[defaultStyles.flex1]}>
        {renderHeader()}
        <EmptyCard title={emptyListTitle} subtitle={emptyListSubtitle} />
      </View>
    );
  };

  return challenges.length ? (
    <FlatList
      data={challenges}
      renderItem={renderChallenge}
      keyExtractor={(item) => `${queueId}_${item.id}`}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={Separator}
      ListHeaderComponent={renderHeader}
      // ListEmptyComponent={renderEmptyCard}
    />
  ) : (
    renderEmptyCard()
  );
};

export default ChallengesList;
