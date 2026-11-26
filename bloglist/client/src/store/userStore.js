import { create } from 'zustand';
import loginService from '../services/login';
import blogService from '../services/blogs';
import userService from '../services/users';
import useNotificationStore from './notificationStore';

const useUserStore = create((set) => ({
  loggedUser: null,
  users: [],
  actions: {
    initialize: async () => {
      const loggedUserJSON = window.localStorage.getItem(
        'loggedBloglistAppUser',
      );
      if (loggedUserJSON) {
        const loggedUser = JSON.parse(loggedUserJSON);
        set(() => ({ loggedUser }));
        blogService.setToken(loggedUser.token);
      }

      const users = await userService.getAll();
      set(() => ({ users }));
    },
    login: async (username, password) => {
      try {
        const loggedUser = await loginService.login({ username, password });
        window.localStorage.setItem(
          'loggedBloglistAppUser',
          JSON.stringify(loggedUser),
        );
        blogService.setToken(loggedUser.token);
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
      window.localStorage.removeItem('loggedBloglistAppUser');
      blogService.setToken(null);
      set(() => ({ loggedUser: null }));
    },
  },
}));

export const useLoggedUser = () => useUserStore((state) => state.loggedUser);
export const useUsers = () => useUserStore((state) => state.users);
export const useUserActions = () => useUserStore((state) => state.actions);

export default useUserStore;
