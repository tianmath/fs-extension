import { create } from 'zustand';

const useNotificationStore = create((set) => ({
  message: null,
  messageTimer: null,
  actions: {
    displayNotification: (type, message, duration) => {
      set((state) => {
        if (state.messageTimer !== null) clearTimeout(state.messageTimer);

        const currentMessageTimer = setTimeout(() => {
          set(() => ({ message: null, messageTimer: null }));
        }, duration);

        return {
          message: { type, text: message },
          messageTimer: currentMessageTimer,
        };
      });
    },
  },
}));

export const useNotificationMessage = () =>
  useNotificationStore((state) => state.message);
export const useNotificationActions = () =>
  useNotificationStore((state) => state.actions);

export default useNotificationStore;
