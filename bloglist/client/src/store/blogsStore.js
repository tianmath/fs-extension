import { create } from 'zustand';

import blogService from '../services/blogs';
import useNotificationStore from './notificationStore';

const descendingBlogsSort = (blog1, blog2) => blog2.likes - blog1.likes;

const useBlogsStore = create((set) => ({
  blogs: [],
  actions: {
    initialize: async () => {
      const fetcheblogs = await blogService.getAll();
      set(() => ({ blogs: fetcheblogs.toSorted(descendingBlogsSort) }));
    },
    addBlog: async (blog) => {
      try {
        const returnedBlog = await blogService.create(blog);
        set((state) => ({ blogs: state.blogs.concat(returnedBlog) }));
        useNotificationStore
          .getState()
          .actions.displayNotification(
            'success',
            `a new blog "${returnedBlog.title}" by ${returnedBlog.author} added`,
            3000,
          );
      } catch (err) {
        useNotificationStore
          .getState()
          .actions.displayNotification(
            'error',
            'title or url are missing, or your session expired',
            5000,
          );
        throw err;
      }
    },
    likeBlog: async (blog) => {
      await blogService.update(blog.id, {
        likes: blog.likes + 1,
      });

      set((state) => ({
        blogs: state.blogs
          .map((b) =>
            b.id !== blog.id ? b : { ...blog, likes: blog.likes + 1 },
          )
          .toSorted(descendingBlogsSort),
      }));
    },
    removeBlog: async (blog) => {
      if (window.confirm(`Remove ${blog.title} by ${blog.author}?`)) {
        try {
          await blogService.remove(blog.id);
          set((state) => ({
            blogs: state.blogs.filter((b) => b.id !== blog.id),
          }));
          useNotificationStore
            .getState()
            .actions.displayNotification(
              'success',
              'blog successfully removed',
              3000,
            );
          return true;
        } catch (err) {
          useNotificationStore
            .getState()
            .actions.displayNotification(
              'error',
              err.response.data.error,
              3000,
            );
          throw err;
        }
      }
      return false;
    },
    commentBlog: async (id, comment) => {
      const returnedBlog = await blogService.postComment(id, comment);
      set((state) => ({
        blogs: state.blogs.map((b) =>
          b.id === returnedBlog.id ? returnedBlog : b,
        ),
      }));
    },
  },
}));

export const useBlogs = () => useBlogsStore((state) => state.blogs);
export const useBlogsActions = () => useBlogsStore((state) => state.actions);

export default useBlogsStore;
