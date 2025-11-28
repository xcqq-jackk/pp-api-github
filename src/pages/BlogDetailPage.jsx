import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import apiClient from '../services/apiClient';

const BlogDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentBody, setCommentBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [commentError, setCommentError] = useState(null);
  const [commentLoading, setCommentLoading] = useState(false);

  const fetchComments = useCallback(async () => {
    try {
      const { data } = await apiClient.get(`/blog/${id}/comments`);
      setComments(data);
    } catch (err) {
      setCommentError('Unable to load comments');
    }
  }, [id]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data: postData } = await apiClient.get(`/blog/${id}`);
        setPost(postData);
        await fetchComments();
      } catch (err) {
        setError('Unable to load blog post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, fetchComments]);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();
    if (!commentBody.trim()) return;

    setCommentLoading(true);
    setCommentError(null);
    try {
      await apiClient.post(`/blog/${id}/comments`, { body: commentBody });
      setCommentBody('');
      fetchComments();
    } catch (err) {
      setCommentError(err.response?.data?.message || 'Unable to post comment');
    } finally {
      setCommentLoading(false);
    }
  };

  if (loading) return <p>Loading post...</p>;
  if (error || !post) return <p className="alert">{error || 'Post not found'}</p>;

  return (
    <section>
      <div className="page-heading">
        <p className="muted">Blog Post</p>
        <h1>{post.title}</h1>
        <p>By {post.author?.username} • {new Date(post.createdAt).toLocaleDateString()}</p>
      </div>
      <article className="card">
        <p>{post.content}</p>
      </article>

      <section>
        <div className="page-heading">
          <h2>Comments</h2>
        </div>
        {commentError && <p className="alert">{commentError}</p>}
        <div className="list-stack">
          {comments.map((comment) => (
            <div key={comment._id} className="card">
              <p className="muted">{comment.author?.username}</p>
              <p>{comment.body}</p>
            </div>
          ))}
          {comments.length === 0 && <p>No comments yet.</p>}
        </div>

        {user ? (
          <form className="form-grid" onSubmit={handleCommentSubmit}>
            <textarea
              value={commentBody}
              onChange={(e) => setCommentBody(e.target.value)}
              placeholder="Share your thoughts"
              rows={4}
            />
            <button type="submit" className="primary" disabled={commentLoading}>
              {commentLoading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p className="muted">Login to add a comment.</p>
        )}
      </section>
    </section>
  );
};

export default BlogDetailPage;
