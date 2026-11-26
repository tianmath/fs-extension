import { useEffect } from 'react';
import { Routes, Route, useMatch } from 'react-router-dom';
import {
  Container,
  createTheme,
  CssBaseline,
  ThemeProvider,
} from '@mui/material';

import { useBlogs, useBlogsActions } from './store/blogsStore';
import PageNotFound from './components/PageNotFound';
import ErrorBoundary from './components/ErrorBoundary';
import LoginForm from './components/LoginForm';
import Bloglist from './components/Bloglist';
import Blog from './components/Blog';
import BlogForm from './components/BlogForm';
import Menu from './components/Menu';
import Notification from './components/Notification';
import { useLoggedUser, useUserActions, useUsers } from './store/userStore';
import UserList from './components/UserList';
import User from './components/User';

const theme = createTheme({
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const App = () => {
  const blogs = useBlogs();
  const loggedUser = useLoggedUser();
  const users = useUsers();
  const { initialize: initializeLoggedUserAndUsers } = useUserActions();
  const { initialize: initializeBlog } = useBlogsActions();

  useEffect(() => {
    initializeBlog();
    initializeLoggedUserAndUsers();
  }, [initializeBlog, initializeLoggedUserAndUsers]);

  const blogMatch = useMatch('/blogs/:id');
  const blog = blogMatch
    ? blogs.find((blog) => blog.id === blogMatch.params.id)
    : null;

  const userMatch = useMatch('/users/:id');
  const user = userMatch
    ? users.find((user) => user.id === userMatch.params.id)
    : null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container>
        <Menu loggedUser={loggedUser} />

        <ErrorBoundary>
          <Notification />

          <Routes>
            <Route path='/' element={<Bloglist blogs={blogs} />} />
            <Route
              path='/blogs/:id'
              element={<Blog blog={blog} loggedUser={loggedUser} />}
            />
            <Route path='/create' element={loggedUser && <BlogForm />} />
            <Route path='/users' element={<UserList users={users} />} />
            <Route path='/users/:id' element={<User user={user} />} />
            <Route path='/login' element={<LoginForm />} />
            <Route path='*' element={<PageNotFound />} />
          </Routes>
        </ErrorBoundary>
      </Container>
    </ThemeProvider>
  );
};

export default App;
