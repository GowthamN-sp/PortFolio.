import { motion } from "framer-motion";
import { useInView } from "../../hooks/useInView";
import { experience } from "../../data/experience";
import "./Experience.css";

const Experience = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">
            My professional <span className="highlight">journey</span>
          </h2>
        </motion.div>

        <div className="experience__timeline">
          {experience.map((item, i) => (
            <motion.div
              key={item.company}
              className="experience__item"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="experience__marker" />
              <div className="experience__card glass-panel">
                <div className="experience__card-top">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience__company">{item.company}</p>
                  </div>
                  <span className="tag">{item.duration}</span>
                </div>
                <p className="experience__desc">{item.description}</p>
                <div className="experience__tech">
                  {item.technologies.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
