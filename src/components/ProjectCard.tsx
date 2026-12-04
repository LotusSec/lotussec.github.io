import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={project.featured ? "project project--featured" : "project"}>
      <div className="project-body">
        <span className="project-category">
          {project.featured && <span className="badge">Featured</span>}
          {project.category}
        </span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {project.highlights && project.highlights.length > 0 && (
          <ul className="highlights">
            {project.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        )}
        {project.technologies && project.technologies.length > 0 && (
          <ul className="tech-list" aria-label="Technologies">
            {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        )}
      </div>
      <div className="project-links">
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>}
      </div>
    </article>
  );
}
