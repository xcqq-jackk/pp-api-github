import { Link } from 'react-router-dom';

const BlogPostCard = ({ post, onEdit, onDelete, showActions = false }) => (
  <article className="card">
    <header>
      <h3>{post.title}</h3>
      <p className="muted">By {post.author?.username || 'Unknown'} • {new Date(post.createdAt).toLocaleDateString()}</p>
    </header>
    <p className="clamp-text">{post.content}</p>
    <div className="card-links">
      <Link to={`/blog/${post._id}`}>Read Details</Link>
      {showActions && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(post)}>
            Edit
          </button>
          <button type="button" className="danger" onClick={() => onDelete(post._id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  </article>
);

export default BlogPostCard;
