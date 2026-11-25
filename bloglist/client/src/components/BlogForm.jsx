import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField } from '@mui/material';
import { useBlogsActions } from '../store/blogsStore';

const BlogForm = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');
  const navigate = useNavigate();
  const { addBlog } = useBlogsActions();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newBlog = {
      title,
      author,
      url,
    };

    try {
      await addBlog(newBlog);
      navigate('/');
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      <h2>create new</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <TextField
            label='title'
            margin='dense'
            sx={{ width: '50%' }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <TextField
            label='author'
            margin='dense'
            sx={{ width: '50%' }}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div>
          <TextField
            label='url'
            margin='dense'
            sx={{ width: '50%' }}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <Button variant='contained' sx={{ marginTop: 1 }} type='submit'>
          create
        </Button>
      </form>
    </>
  );
};

export default BlogForm;
