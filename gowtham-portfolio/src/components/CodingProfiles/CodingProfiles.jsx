import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiArrowUpRight } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { useInView } from "../../hooks/useInView";
import { profiles } from "../../data/profiles";
import "./CodingProfiles.css";

const ICONS = {
  github: <FiGithub size={22} />,
  linkedin: <FiLinkedin size={22} />,
  leetcode: <SiLeetcode size={22} />,
};

const CodingProfiles = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="profiles" className="section profiles">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Coding Profiles</span>
          <h2 className="section-title">
            Find me <span className="highlight">online</span>
          </h2>
        </motion.div>

        <div className="profiles__grid">
          {profiles.map((profile, i) => (
            <motion.a
              href={profile.link}
              target="_blank"
              rel="noreferrer"
              className="profiles__card glass-panel"
              key={profile.name}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              <div className="profiles__card-icon">{ICONS[profile.icon]}</div>
              <h3>{profile.name}</h3>
              <p>{profile.description}</p>
              <span className="profiles__card-link">
                Visit profile <FiArrowUpRight size={14} />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
