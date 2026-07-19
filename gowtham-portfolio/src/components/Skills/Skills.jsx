import { motion } from "framer-motion";
import { FiCode, FiLayout, FiServer, FiDatabase, FiTool, FiCpu } from "react-icons/fi";
import { useInView } from "../../hooks/useInView";
import { skillCategories } from "../../data/skills";
import "./Skills.css";

const ICONS = {
  code: <FiCode />,
  layout: <FiLayout />,
  server: <FiServer />,
  database: <FiDatabase />,
  tool: <FiTool />,
  cpu: <FiCpu />,
};

const Skills = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">
            Technologies I <span className="highlight">work with</span>
          </h2>
        </motion.div>

        <div className="skills__grid">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              className="skills__card glass-panel"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              <div className="skills__card-head">
                <span className="skills__card-icon">{ICONS[cat.icon]}</span>
                <h3>{cat.category}</h3>
              </div>
              <ul className="skills__list">
                {cat.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
