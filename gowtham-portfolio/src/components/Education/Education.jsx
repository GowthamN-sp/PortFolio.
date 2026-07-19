import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { useInView } from "../../hooks/useInView";
import { education } from "../../data/education";
import "./Education.css";

const Education = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="education" className="section education">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">
            My academic <span className="highlight">journey</span>
          </h2>
        </motion.div>

        <div className="education__timeline">
          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              className="education__item"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="education__marker">
                <FiBookOpen size={14} />
              </div>
              <div className="education__card glass-panel">
                <div className="education__card-top">
                  <h3>{item.degree}</h3>
                  <span className="tag">{item.duration}</span>
                </div>
                <p className="education__institution">{item.institution}</p>
                <p className="education__score">{item.score}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
