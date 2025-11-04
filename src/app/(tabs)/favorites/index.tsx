import React, { useMemo } from "react";
import { useMusicStore, selectChallenges } from "src/stores/musicStore";
import ScreenContainer from "src/components/ScreenContainer";
import ChallengesList from "src/components/ChallengesList";
import { Queue } from "src/constants/enums";
import { useTranslation } from "react-i18next";
import { defaultStyles } from "src/styles";

const Favorites: React.FC = () => {
  const challenges = useMusicStore(selectChallenges);

  const { t } = useTranslation();

  const favoriteList = useMemo(() => {
    return challenges.filter((challenge) => challenge.isFavorite);
  }, [challenges]);

  return (
    <ScreenContainer
      style={favoriteList?.length ? defaultStyles.flex0 : defaultStyles.flex1}
    >
      <ChallengesList
        challenges={favoriteList}
        queueId={Queue.FAVORITE_QUEUE}
        title={t("favorites.title")}
        emptyListTitle={t("favorites.no_favorites_title")}
        emptyListSubtitle={t("favorites.no_favorites_subtitle")}
      />
    </ScreenContainer>
  );
};
export default Favorites;
