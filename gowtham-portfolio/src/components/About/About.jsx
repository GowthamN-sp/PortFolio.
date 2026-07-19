import { motion } from "framer-motion";
import { FiCode, FiZap, FiTarget, FiFeather } from "react-icons/fi";
import { useInView } from "../../hooks/useInView";
import "./About.css";

const traits = [
  {
    icon: <FiTarget />,
    title: "Problem Solver",
    desc: "Strong grounding in Data Structures & Algorithms to break down and solve real-world problems.",
  },
  {
    icon: <FiCode />,
    title: "Full Stack Developer",
    desc: "Comfortable across the stack — Python, Django, React, JavaScript and SQL.",
  },
  {
    icon: <FiZap />,
    title: "Fast Learner",
    desc: "Continuously enhancing technical expertise while building production-style applications.",
  },
  {
    icon: <FiFeather />,
    title: "Clean Code",
    desc: "Focused on scalable, maintainable software built on solid CS fundamentals.",
  },
];

const About = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            A little about <span className="highlight">who I am</span>
          </h2>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              I'm a Computer Science Engineering graduate from SDM Institute of Technology, Ujire,
              with a CGPA of <strong>8.67/10</strong> and a strong foundation in Software
              Development, Data Structures &amp; Algorithms, Object-Oriented Programming, DBMS,
              Operating Systems and Computer Networks.
            </p>
            <p>
              I've built full-stack web applications using <strong>Python, Django, React and
              SQL</strong>, and completed a Python Full Stack Developer internship at QSpiders,
              Bengaluru, where I worked on real-world tasks involving database design, CRUD
              operations, debugging and API integration.
            </p>
            <p>
              I'm passionate about building scalable software solutions, solving real-world
              problems, and continuously growing as a developer.
            </p>

            <div className="about__quote">"Code. Learn. Build. Repeat."</div>
          </motion.div>

          <div className="about__cards">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.title}
                className="about__card glass-panel"
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <div className="about__card-icon">{trait.icon}</div>
                <h3>{trait.title}</h3>
                <p>{trait.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
