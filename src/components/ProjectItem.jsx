import { Ellipsis } from "lucide-react";

export default function ProjectItem({ project }) {
  return (
    <div className="project">
      <div className="project-column">
        <h3>{project.title}</h3>
        <ul className="project-description">
          {project.description.map((line) => (
            <p>{line}</p>
          ))}
        </ul>
        <ul className="tech-stack">
          {project.techStack.map((tech) => (
            <p>{tech}</p>
          ))}
        </ul>
        <div className="links">
          {Array.isArray(project.liveLink) ? (
            project.liveLink.map((link) => (
              <a
                className="project-link project-live pill-link"
                href={link.url}
                target="_blank"
              >
                {link.title}
              </a>
            ))
          ) : (
            <a
              className="project-link project-live pill-link"
              href={project.liveLink}
              target="_blank"
            >
              Live Demo
            </a>
          )}
          <a
            className="project-link pill-link"
            href={project.githubLink}
            target="_blank"
          >
            View Code
          </a>
        </div>
      </div>
      <div className="project-webpage">
        <div className="project-webpage-title-bar">
          <Ellipsis />
          <p>{project.title}</p>
        </div>
        <div className="project-webpage-content">
          <img src={project.imgUrl} />
        </div>
      </div>
    </div>
  );
}
