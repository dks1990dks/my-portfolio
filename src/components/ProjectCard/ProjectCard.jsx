import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project }) {
  // Safely look for the first image in the array, fallback to default if missing
  const cardImage = project.images && project.images.length > 0 
    ? project.images[0] 
    : "/storePage.png";

  return (
    <div className="glass rounded-3xl overflow-hidden">

      <img
        src={cardImage}
        alt={project.title}
        className="h-60 w-full object-fill transition-all duration-300 hover:scale-105"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/storePage.png";
        }}
      />

      <div className="p-8">

        <h3 className="text-3xl font-bold">
          {project.title}
        </h3>

        <p className="text-slate-300 mt-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="bg-sky-500 px-3 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mt-8">

          <a
            href={project.github}
            target="_blank"
            className="flex items-center gap-2"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.live}
            target="_blank"
            className="flex items-center gap-2"
          >
            <FaExternalLinkAlt />
            Demo
          </a>

        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="inline-block mt-8 text-sky-400"
        >
          View Case Study →
        </Link>

      </div>

    </div>
  );
}

export default ProjectCard;