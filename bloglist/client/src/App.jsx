import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useMatch } from 'react-router-dom';
import { Container } from '@mui/material';

import { useBlogs, useBlogsActions } from './store/blogsStore';
import { useNotificationActions } from './store/notificationStore';
import PageNotFound from './components/PageNotFound';
import ErrorBoundary from './components/ErrorBoundary';
import loginService from './services/login';
import blogService from './services/blogs';
import LoginForm from './components/LoginForm';
import Bloglist from './components/Bloglist';
import Blog from './components/Blog';
import BlogForm from './components/BlogForm';
import Menu from './components/Menu';
import Notification from './components/Notification';

// const descendingBlogsSort = (blog1, blog2) => blog2.likes - blog1.likes;

const App = () => {
  const blogs = useBlogs();
  const [user, setUser] = useState(null);
  const { displayNotification } = useNotificationActions();
  const { initialize } = useBlogsActions();
  const navigate = useNavigate();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    (() => {
      const loggedUserJSON = window.localStorage.getItem(
        'loggedBloglistAppUser',
      );
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON);
        setUser(user);
        blogService.setToken(user.token);
      }
    })();
  }, []);

  const handleLogin = async (username, password) => {
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem(
        'loggedBloglistAppUser',
        JSON.stringify(user),
      );
      blogService.setToken(user.token);
      setUser(user);
      navigate('/');
    } catch {
      displayNotification('error', 'wrong username or password', 3000);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBloglistAppUser');
    blogService.setToken(null);
    setUser(null);
    navigate('/');
  };

  const likeBlog = async (blog) => {
    await blogService.update(blog.id, {
      likes: blog.likes + 1,
    });

    /*
    setBlogs((blogs) =>
      blogs
        .map((b) => (b.id !== blog.id ? b : { ...blog, likes: blog.likes + 1 }))
        .toSorted(descendingBlogsSort),
    );
    */
  };

  const removeBlog = async (blog) => {
    /*
    if (window.confirm(`Remove ${blog.title} by ${blog.author}?`)) {
      try {
        await blogService.remove(blog.id);
        setBlogs(blogs.filter((b) => b.id !== blog.id));
        displayNotification('success', 'blog successfully remove', 3000);
        navigate('/');
      } catch (error) {
        displayNotification('error', error.response.data.error, 3000);
      }
    }
    */
  };

  const match = useMatch('/blogs/:id');
  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;

  return (
    <Container>
      <Menu user={user} handleLogout={handleLogout} />

      <ErrorBoundary>
        <Notification />

        <Routes>
          <Route path='/' element={<Bloglist blogs={blogs} />} />
          <Route
            path='/blogs/:id'
            element={
              <>
                {!blog ? (
                  <PageNotFound />
                ) : (
                  <Blog
                    blog={blog}
                    user={user}
                    onLike={likeBlog}
                    onRemove={removeBlog}
                  />
                )}
              </>
            }
          />
          <Route path='/create' element={user && <BlogForm />} />
          <Route
            path='/login'
            element={<LoginForm handleLogin={handleLogin} />}
          />
          <Route path='*' element={<PageNotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  );
};

export default App;
