import { useEffect, useRef } from "react";
import { setupTrackPlayer } from "src/services/audioService";

const useSetupTrackPlayer = ({ onLoad }: { onLoad?: () => void }) => {
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) {
      return;
    }

    setupTrackPlayer()
      .then(() => {
        isInitialized.current = true;
        onLoad?.();
      })
      .catch((error) => {
        isInitialized.current = false;
        console.error("setupTrackPlayer error: ", error);
      });
  }, []);
};

export default useSetupTrackPlayer;
