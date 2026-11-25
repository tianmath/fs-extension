import { create } from 'zustand';
import loginService from '../services/login';
import blogService from '../services/blogs';
import useNotificationStore from './notificationStore';

const useUserStore = create((set) => ({
  user: null,
  actions: {
    initialize: () => {
      const loggedUserJSON = window.localStorage.getItem(
        'loggedBloglistAppUser',
      );
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON);
        set(() => ({ user }));
        blogService.setToken(user.token);
      }
    },
    login: async (username, password) => {
      try {
        const user = await loginService.login({ username, password });
        window.localStorage.setItem(
          'loggedBloglistAppUser',
          JSON.stringify(user),
        );
        blogService.setToken(user.token);
        set(() => ({ user }));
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
      window.localStorage.removeItem('loggedBloglistAppUser');
      blogService.setToken(null);
      set(() => ({ user: null }));
    },
  },
}));

export const useUser = () => useUserStore((state) => state.user);
export const useUserActions = () => useUserStore((state) => state.actions);

export default useUserStore;
