import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from "react-icons/fi";
import { useTypewriter } from "../../hooks/useTypewriter";
import { hero } from "../../data/hero";
import "./Hero.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const Hero = () => {
  const typedTitle = useTypewriter(hero.titles, { pauseTime: 1800 });

  return (
    <section id="home" className="hero">
      <div className="hero__orb hero__orb--violet" />
      <div className="hero__orb hero__orb--cyan" />

      <div className="container hero__grid">
        <div className="hero__content">
          <motion.p className="hero__wave" {...fadeUp(0)}>
            👋 {hero.greeting}
          </motion.p>

          <motion.h1 className="hero__name" {...fadeUp(0.08)}>
            {hero.name}
          </motion.h1>

          <motion.div className="hero__title" {...fadeUp(0.16)}>
            <span>{typedTitle}</span>
            <span className="hero__cursor">|</span>
          </motion.div>

          <motion.p className="hero__desc" {...fadeUp(0.24)}>
            {hero.description}
          </motion.p>

          <motion.div className="hero__actions" {...fadeUp(0.32)}>
            <a href="#contact" className="btn btn-primary">
              Connect
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
            <a href={hero.resumeFile} download className="btn btn-outline">
              <FiDownload size={16} /> Resume
            </a>
          </motion.div>

          <motion.div className="hero__socials" {...fadeUp(0.4)}>
            <span className="hero__socials-label">Let's connect</span>
            <div className="hero__socials-icons">
              <a href="https://www.linkedin.com/in/gowtham--n/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <FiLinkedin size={18} />
              </a>
              <a href="https://github.com/GowthamN-sp" aria-label="GitHub" target="_blank" rel="noreferrer">
                <FiGithub size={18} />
              </a>
              <a  href="https://mail.google.com/mail/?view=cm&fs=1&to=gowthamnvngowda@gmail.com" aria-label="Email">
                <FiMail size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div className="hero__stats" {...fadeUp(0.48)}>
            {hero.stats.map((stat) => (
              <div className="hero__stat-card glass-panel" key={stat.label}>
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__photo-ring">
            <img src={hero.profileImage} alt={hero.name} className="hero__photo" />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-label="Scroll to About section"
      >
        <FiArrowDown size={16} />
      </motion.a>
    </section>
  );
};

export default Hero;
