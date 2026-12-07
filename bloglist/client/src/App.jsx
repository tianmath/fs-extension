import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import {
  Container,
  createTheme,
  CssBaseline,
  ThemeProvider,
} from '@mui/material';

import { useBlogsActions } from './store/blogsStore';
import PageNotFound from './components/PageNotFound';
import ErrorBoundary from './components/ErrorBoundary';
import LoginForm from './components/LoginForm';
import Bloglist from './components/Bloglist';
import Blog from './components/Blog';
import BlogForm from './components/BlogForm';
import Menu from './components/Menu';
import Notification from './components/Notification';
import { useLoggedUser, useUserActions } from './store/userStore';
import UserList from './components/UserList';
import User from './components/User';

const theme = createTheme({
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

const App = () => {
  const loggedUser = useLoggedUser();
  const { initialize: initializeLoggedUserAndUsers } = useUserActions();
  const { initialize: initializeBlog } = useBlogsActions();

  useEffect(() => {
    initializeBlog();
    initializeLoggedUserAndUsers();
  }, [initializeBlog, initializeLoggedUserAndUsers]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container>
        <Menu loggedUser={loggedUser} />

        <ErrorBoundary>
          <Notification />

          <Routes>
            <Route path='/' element={<Bloglist />} />
            <Route
              path='/blogs/:id'
              element={<Blog loggedUser={loggedUser} />}
            />
            <Route path='/create' element={loggedUser && <BlogForm />} />
            <Route path='/users' element={<UserList />} />
            <Route path='/users/:id' element={<User />} />
            <Route path='/login' element={<LoginForm />} />
            <Route path='*' element={<PageNotFound />} />
          </Routes>
        </ErrorBoundary>
      </Container>
    </ThemeProvider>
  );
};

export default App;
