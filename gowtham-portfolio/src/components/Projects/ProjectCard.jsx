import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiClock, FiCheck } from "react-icons/fi";
import "./ProjectCard.css";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      className="project-card glass-panel"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
    >
      <div className="project-card__media">
        <img src={project.image} alt={project.title} loading="lazy" />
        <div className="project-card__media-overlay" />
        <span className="project-card__duration">
          <FiClock size={12} /> {project.duration}
        </span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        {project.features?.length > 0 && (
          <ul className="project-card__features">
            {project.features.slice(0, 5).map((feature) => (
              <li key={feature}>
                <FiCheck size={13} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="project-card__tech">
          {project.technologies.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline project-card__btn"
          >
            <FiGithub size={16} /> GitHub
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary project-card__btn"
            >
              <FiExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
