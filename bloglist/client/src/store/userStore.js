import { create } from 'zustand';
import loginService from '../services/login';
import blogService from '../services/blogs';
import userService from '../services/users';
import useNotificationStore from './notificationStore';

const useUserStore = create((set) => ({
  user: null,
  users: [],
  actions: {
    initialize: async () => {
      const loggedUserJSON = window.localStorage.getItem(
        'loggedBloglistAppUser',
      );
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON);
        set(() => ({ user }));
        blogService.setToken(user.token);
      }

      const users = await userService.getAll();
      set(() => ({ users }));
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
export const useUsers = () => useUserStore((state) => state.users);
export const useUserActions = () => useUserStore((state) => state.actions);

export default useUserStore;
