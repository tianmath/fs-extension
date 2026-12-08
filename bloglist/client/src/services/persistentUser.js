import loginService from '../services/login';
import blogService from '../services/blogs';

const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem('loggedBloglistAppUser');
  if (loggedUserJSON) {
    const loggedUser = JSON.parse(loggedUserJSON);

    blogService.setToken(loggedUser.token);
    return loggedUser;
  }
};

const saveUser = async (username, password) => {
  const loggedUser = await loginService.login({ username, password });
  window.localStorage.setItem(
    'loggedBloglistAppUser',
    JSON.stringify(loggedUser),
  );
  blogService.setToken(loggedUser.token);
  return loggedUser;
};

const removeUser = () => {
  window.localStorage.removeItem('loggedBloglistAppUser');
  blogService.setToken(null);
};

export default { getUser, saveUser, removeUser };
