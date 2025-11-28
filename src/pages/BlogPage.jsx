import { useEffect, useState } from 'react';
import apiClient from '../services/apiClient';
import BlogPostCard from '../components/BlogPostCard';

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await apiClient.get('/blog');
        setPosts(data);
      } catch (err) {
        setError('Unable to load blog posts');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className="alert">{error}</p>;

  return (
    <section>
      <div className="page-heading">
        <h1>Blog</h1>
        <p>Long-form reflections directly powered by the API.</p>
      </div>
      <div className="grid">
        {posts.map((post) => (
          <BlogPostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
};

export default BlogPage;
