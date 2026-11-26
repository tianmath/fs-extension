import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { useBlogsActions } from '../store/blogsStore';
import PageNotFound from './PageNotFound';

const Blog = ({ blog, user }) => {
  const { likeBlog, removeBlog } = useBlogsActions();
  const navigate = useNavigate();

  const handleRemove = async (blog) => {
    try {
      const deleted = await removeBlog(blog);
      if (deleted) navigate('/');
    } catch (err) {
      console.log(err.message);
    }
  };

  if (!blog) return <PageNotFound />;

  return (
    <div
      style={{
        marginTop: '20px',
        width: '85%',
        display: 'flex',
        flexDirection: 'column',
        fontSize: '1rem',
        lineHeight: '2',
        borderRadius: '10px',
        padding: '20px',
        boxShadow: '-1px 1px 5px -2px grey',
      }}
    >
      <h2 style={{ marginBlock: '0' }}>{blog.title}</h2>

      <div style={{ fontSize: '20px', color: 'grey' }}>by {blog.author}</div>

      <div>
        <Link>{blog.url}</Link>
      </div>
      <div style={{ color: 'grey' }}>Added by {blog.user.name}</div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        }}
      >
        <span>{blog.likes} likes</span>
        {user && (
          <Button variant='outlined' onClick={() => likeBlog(blog)}>
            like
          </Button>
        )}
        {user && blog.user.username === user.username && (
          <Button
            variant='outlined'
            color='error'
            onClick={async () => await handleRemove(blog)}
          >
            remove
          </Button>
        )}
      </div>
    </div>
  );
};

export default Blog;
