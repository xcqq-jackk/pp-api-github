import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../services/apiClient';
import ProjectCard from '../components/ProjectCard';
import BlogPostCard from '../components/BlogPostCard';

const defaultProject = { title: '', description: '', repoUrl: '', liveUrl: '' };
const defaultPost = { title: '', content: '' };

const AdminPage = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [posts, setPosts] = useState([]);
  const [projectForm, setProjectForm] = useState(defaultProject);
  const [postForm, setPostForm] = useState(defaultPost);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingPostId, setEditingPostId] = useState(null);
  const [status, setStatus] = useState({ message: null, type: 'info' });

  const showStatus = (message, type = 'info') => {
    setStatus({ message, type });
    setTimeout(() => setStatus({ message: null, type: 'info' }), 3000);
  };

  const fetchData = async () => {
    try {
      const [projectsRes, postsRes] = await Promise.all([apiClient.get('/projects'), apiClient.get('/blog')]);
      setProjects(projectsRes.data);
      setPosts(postsRes.data);
    } catch (err) {
      showStatus('Failed to load dashboard data', 'error');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleProjectChange = (event) => {
    const { name, value } = event.target;
    setProjectForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePostChange = (event) => {
    const { name, value } = event.target;
    setPostForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetProjectForm = () => {
    setProjectForm(defaultProject);
    setEditingProjectId(null);
  };

  const resetPostForm = () => {
    setPostForm(defaultPost);
    setEditingPostId(null);
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingProjectId) {
        await apiClient.put(`/projects/${editingProjectId}`, projectForm);
        showStatus('Project updated');
      } else {
        await apiClient.post('/projects', projectForm);
        showStatus('Project created');
      }
      resetProjectForm();
      fetchData();
    } catch (err) {
      showStatus(err.response?.data?.message || 'Project save failed', 'error');
    }
  };

  const handlePostSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingPostId) {
        await apiClient.put(`/blog/${editingPostId}`, postForm);
        showStatus('Blog post updated');
      } else {
        await apiClient.post('/blog', postForm);
        showStatus('Blog post created');
      }
      resetPostForm();
      fetchData();
    } catch (err) {
      showStatus(err.response?.data?.message || 'Blog save failed', 'error');
    }
  };

  const handleProjectDelete = async (projectId) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await apiClient.delete(`/projects/${projectId}`);
      showStatus('Project deleted');
      fetchData();
    } catch (err) {
      showStatus('Unable to delete project', 'error');
    }
  };

  const handlePostDelete = async (postId) => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      await apiClient.delete(`/blog/${postId}`);
      showStatus('Blog post deleted');
      fetchData();
    } catch (err) {
      showStatus('Unable to delete blog post', 'error');
    }
  };

  const handleProjectEdit = (project) => {
    setProjectForm({ title: project.title, description: project.description, repoUrl: project.repoUrl || '', liveUrl: project.liveUrl || '' });
    setEditingProjectId(project._id);
  };

  const handlePostEdit = (post) => {
    setPostForm({ title: post.title, content: post.content });
    setEditingPostId(post._id);
  };

  if (!user) {
    return <p className="alert">You must be logged in to manage content.</p>;
  }

  return (
    <section>
      <div className="page-heading">
        <h1>Admin Dashboard</h1>
        <p>Manage portfolio projects and blog posts with secure API calls.</p>
      </div>
      {status.message && (
        <p className={status.type === 'error' ? 'alert' : 'muted'}>{status.message}</p>
      )}

      <div className="two-column">
        <div>
          <h2>Project Manager</h2>
          <form className="form-grid" onSubmit={handleProjectSubmit}>
            <input name="title" value={projectForm.title} onChange={handleProjectChange} placeholder="Title" required />
            <textarea
              name="description"
              value={projectForm.description}
              onChange={handleProjectChange}
              placeholder="Description"
              rows={4}
              required
            />
            <input name="repoUrl" value={projectForm.repoUrl} onChange={handleProjectChange} placeholder="Repository URL" />
            <input name="liveUrl" value={projectForm.liveUrl} onChange={handleProjectChange} placeholder="Live URL" />
            <div className="card-actions">
              <button type="submit" className="primary">
                {editingProjectId ? 'Update Project' : 'Add Project'}
              </button>
              {editingProjectId && (
                <button type="button" onClick={resetProjectForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
          <div className="list-stack" style={{ marginTop: '1.5rem' }}>
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onEdit={handleProjectEdit}
                onDelete={handleProjectDelete}
                showActions
              />
            ))}
          </div>
        </div>

        <div>
          <h2>Blog Manager</h2>
          <form className="form-grid" onSubmit={handlePostSubmit}>
            <input name="title" value={postForm.title} onChange={handlePostChange} placeholder="Title" required />
            <textarea
              name="content"
              value={postForm.content}
              onChange={handlePostChange}
              placeholder="Content"
              rows={6}
              required
            />
            <div className="card-actions">
              <button type="submit" className="primary">
                {editingPostId ? 'Update Post' : 'Add Post'}
              </button>
              {editingPostId && (
                <button type="button" onClick={resetPostForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
          <div className="list-stack" style={{ marginTop: '1.5rem' }}>
            {posts.map((post) => (
              <BlogPostCard
                key={post._id}
                post={post}
                onEdit={handlePostEdit}
                onDelete={handlePostDelete}
                showActions
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminPage;
