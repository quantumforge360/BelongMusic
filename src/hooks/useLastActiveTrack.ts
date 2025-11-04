import { useEffect, useState } from "react";
import { Track, useActiveTrack } from "react-native-track-player";

const useLastActiveTrack = () => {
  const activeTrack: Track | undefined = useActiveTrack();

  const [lastActiveTrack, setLastActiveTrack] = useState<Track>();

  useEffect(() => {
    if (!activeTrack) return;

    setLastActiveTrack(activeTrack);
  }, [activeTrack]);

  return lastActiveTrack;
};
export default useLastActiveTrack;
