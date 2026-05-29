import { ExternalLink, Github } from "lucide-react";

function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden border border-white/15 bg-panel shadow-comic">
      <div className="flex aspect-video items-center justify-center bg-halftone p-8">
        <p className="font-display text-4xl font-black uppercase text-paper/90">
          {project.badge}
        </p>
      </div>
      <div className="p-6">
        <h3 className="font-display text-3xl font-black uppercase text-paper">{project.title}</h3>
        <p className="mt-3 text-paper/75">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="border border-action/60 px-3 py-1 text-xs uppercase text-action">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a className="icon-link" href={project.demoUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={18} />
            Live
          </a>
          <a className="icon-link" href={project.githubUrl} target="_blank" rel="noreferrer">
            <Github size={18} />
            Code
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
