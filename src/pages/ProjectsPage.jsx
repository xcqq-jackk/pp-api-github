import { useEffect, useState } from 'react';
import apiClient from '../services/apiClient';
import ProjectCard from '../components/ProjectCard';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await apiClient.get('/projects');
        setProjects(data);
      } catch (err) {
        setError('Unable to load projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p className="alert">{error}</p>;

  return (
    <section>
      <div className="page-heading">
        <h1>Projects</h1>
        <p>All portfolio work is sourced directly from the live API.</p>
      </div>
      <div className="grid">
        {projects.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
