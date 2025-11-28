const ProjectCard = ({ project, onEdit, onDelete, showActions = false }) => (
  <article className="card">
    <header>
      <h3>{project.title}</h3>
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          Repository
        </a>
      )}
    </header>
    <p>{project.description}</p>
    <div className="card-links">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Live Demo
        </a>
      )}
      {showActions && (
        <div className="card-actions">
          <button type="button" onClick={() => onEdit(project)}>
            Edit
          </button>
          <button type="button" className="danger" onClick={() => onDelete(project._id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  </article>
);

export default ProjectCard;
