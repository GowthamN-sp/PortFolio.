import { motion } from "framer-motion";
import { useInView } from "../../hooks/useInView";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import "./Projects.css";

const Projects = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">
            Things I've <span className="highlight">built</span>
          </h2>
          <p className="section-subtitle">
            A selection of full-stack projects 
            {/* <code className="projects__code-ref"> src/data/projects.js</code>. */}
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
