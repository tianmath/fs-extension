import { AppBar, Button, Stack, Toolbar, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useUserActions } from '../store/userStore';

const Menu = ({ loggedUser }) => {
  const { logout } = useUserActions();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } };

  return (
    <AppBar position='static'>
      <Toolbar>
        <Stack
          direction='row'
          sx={{
            width: '100%',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <div>
            <Button color='inherit' component={Link} to='/' sx={style}>
              blogs
            </Button>

            <Button color='inherit' component={Link} to='/users' sx={style}>
              users
            </Button>

            {!loggedUser ? (
              <Button
                color='inherit'
                variant='outlined'
                component={Link}
                to='/login'
                sx={{ ...style, marginLeft: 3 }}
              >
                login
              </Button>
            ) : (
              <>
                <Button
                  color='inherit'
                  component={Link}
                  to={'/create'}
                  sx={style}
                >
                  new blog
                </Button>
                <Button
                  color='inherit'
                  variant='outlined'
                  onClick={handleLogout}
                  sx={{ ...style, marginLeft: 3 }}
                >
                  logout
                </Button>
              </>
            )}
          </div>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Menu;
