import { create } from 'zustand';

import persistentUserService from '../services/persistentUser';
import userService from '../services/users';
import useNotificationStore from './notificationStore';

const useUserStore = create((set) => ({
  loggedUser: null,
  users: [],
  actions: {
    initialize: async () => {
      const loggedUser = persistentUserService.getUser();
      if (loggedUser) {
        set(() => ({ loggedUser }));
      }

      const users = await userService.getAll();
      set(() => ({ users }));
    },
    login: async (username, password) => {
      try {
        const loggedUser = await persistentUserService.saveUser(
          username,
          password,
        );
        set(() => ({ loggedUser }));
      } catch (err) {
        useNotificationStore
          .getState()
          .actions.displayNotification(
            'error',
            'wrong username or password',
            3000,
          );
        throw err;
      }
    },
    logout: () => {
      persistentUserService.removeUser();
      set(() => ({ loggedUser: null }));
    },
  },
}));

export const useLoggedUser = () => useUserStore((state) => state.loggedUser);
export const useUsers = () => useUserStore((state) => state.users);
export const useUserActions = () => useUserStore((state) => state.actions);

export default useUserStore;
