import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button, TextField } from '@mui/material';
import { useBlogsActions } from '../store/blogsStore';

const CommentForm = () => {
  const [comment, setCommnent] = useState('');
  const blogId = useParams().id;
  const { commentBlog } = useBlogsActions();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await commentBlog(blogId, comment);
    setCommnent('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <TextField
          placeholder='add a comment'
          sx={{ width: '40%' }}
          value={comment}
          onChange={(e) => setCommnent(e.target.value)}
        />{' '}
        <Button
          sx={{ height: '56px', minHeight: '56px' }}
          variant='contained'
          type='submit'
        >
          Add comment
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;
