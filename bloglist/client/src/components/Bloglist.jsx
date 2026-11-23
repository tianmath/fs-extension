import { Link } from 'react-router-dom';

const Bloglist = ({ blogs }) => {
  return (
    <div>
      <h2>blogs</h2>

      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              {blog.title} by {blog.author}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Bloglist;
