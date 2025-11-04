// Home screen - Challenge list (Expo Router)
import React from "react";
import ChallengesList from "src/components/ChallengesList";
import ScreenContainer from "src/components/ScreenContainer";
import { selectChallenges, useMusicStore } from "src/stores/musicStore";
import { useNavigationSearch } from "src/hooks/useNavigationSearch";
import { useTranslation } from "react-i18next";
import { Queue } from "src/constants/enums";
import { defaultStyles } from "src/styles";

const Challenges: React.FC = () => {
  const challenges = useMusicStore(selectChallenges);

  const search = useNavigationSearch({
    searchBarOptions: {
      placeholder: "Find songs",
    },
  });

  const { t } = useTranslation();

  return (
    <ScreenContainer
      style={challenges?.length ? defaultStyles.flex0 : defaultStyles.flex1}
    >
      <ChallengesList
        challenges={challenges}
        queueId={Queue.CHALLENGES_QUEUE}
        title={t("challenges.title")}
        subtitle={t("challenges.subtitle")}
        emptyListTitle={t("challenges.no_challenges_title")}
        emptyListSubtitle={t("challenges.no_challenges_subtitle")}
      />
    </ScreenContainer>
  );
};
export default Challenges;
