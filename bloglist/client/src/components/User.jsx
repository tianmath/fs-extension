import { useParams } from 'react-router-dom';
import { useUsers } from '../store/userStore';
import PageNotFound from './PageNotFound';

const User = () => {
  const users = useUsers();
  const id = useParams().id;
  const user = users.find((user) => user.id === id);

  if (users.length === 0) return <div>loading...</div>;

  if (!user) return <PageNotFound />;

  return (
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default User;
