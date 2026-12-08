import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Button,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
  tableCellClasses,
} from '@mui/material';
import { useBlogs, useBlogsActions } from '../store/blogsStore';
import PageNotFound from './PageNotFound';
import CommentForm from './CommentForm';

const Blog = ({ loggedUser }) => {
  const blogs = useBlogs();
  const id = useParams().id;
  const blog = blogs.find((blog) => blog.id === id);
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

  if (blogs.length === 0) return <div>loading...</div>;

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
        {loggedUser && (
          <Button variant='outlined' onClick={() => likeBlog(blog)}>
            like
          </Button>
        )}
        {loggedUser && blog.user.username === loggedUser.username && (
          <Button
            variant='outlined'
            color='error'
            onClick={async () => await handleRemove(blog)}
          >
            remove
          </Button>
        )}
      </div>

      <h3 style={{ marginBottom: '-0.5rem' }}>comments</h3>

      {loggedUser && <CommentForm />}

      <TableContainer>
        <Table
          sx={{
            [`& .${tableCellClasses.root}`]: {
              borderLeft: 'none',
              borderRight: 'none',
            },
          }}
        >
          <TableBody>
            {blog.comments.map((comment, index) => (
              <TableRow key={index}>
                <TableCell>{comment}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Blog;
