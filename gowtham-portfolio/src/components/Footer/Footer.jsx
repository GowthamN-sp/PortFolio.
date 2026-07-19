import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { hero } from "../../data/hero";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          © {year} {hero.name}. All rights reserved.
        </p>

        <div className="footer__socials">
          <a href={hero.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <FiLinkedin size={16} />
          </a>
          <a href={hero.socials.github} aria-label="GitHub" target="_blank" rel="noreferrer">
            <FiGithub size={16} />
          </a>
          <a href={hero.socials.email} aria-label="Email">
            <FiMail size={16} />
          </a>
        </div>

        <p className="footer__built">Built with React &amp; Framer Motion</p>
      </div>
    </footer>
  );
};

export default Footer;
