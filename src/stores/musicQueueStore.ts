import { create } from "zustand";

type QueueStore = {
  activeQueueId: string | null;
  queueLength: number;
  setActiveQueueId: (id: string) => void;
  setQueueLength: (length: number) => void;
};

export const useMusicQueueStore = create<QueueStore>()((set) => ({
  activeQueueId: null,
  queueLength: 0,

  // Actions
  setActiveQueueId: (id) => set({ activeQueueId: id }),
  setQueueLength: (length) => set({ queueLength: length }),
}));

export const useMusicQueue = () => useMusicQueueStore((state) => state);
