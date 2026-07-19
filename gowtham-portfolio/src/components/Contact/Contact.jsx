import { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiLinkedin, FiGithub, FiSend } from "react-icons/fi";
import { useInView } from "../../hooks/useInView";
import { contact } from "../../data/hero";
import "./Contact.css";

const Contact = () => {
  const [ref, isInView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this up to a form backend (Formspree, EmailJS, etc.) or your own API.
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 3500);
  };

  const contactItems = [
    { icon: <FiPhone />, label: "Phone", value: contact.phone, href: `tel:${contact.phone}` },
    { icon: <FiMail />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: <FiLinkedin />, label: "LinkedIn", value: "Connect with me", href: "https://www.linkedin.com/in/gowtham--n/" },
    { icon: <FiGithub />, label: "GitHub", value: "See my work", href: "https://github.com/GowthamN-sp" },
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">
            Let's work <span className="highlight">together</span>
          </h2>
          <p className="section-subtitle">
            Have an opportunity or a project in mind? My inbox is open.
          </p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {contactItems.map((item) => (
              <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="contact__item glass-panel" key={item.label}>
                <span className="contact__item-icon">{item.icon}</span>
                <div>
                  <p className="contact__item-label">{item.label}</p>
                  <p className="contact__item-value">{item.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            className="contact__form glass-panel"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact__form-row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              value={form.subject}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
            />
            <button type="submit" className="btn btn-primary contact__submit">
              {status === "sent" ? "Message Sent ✓" : (
                <>
                  Send Message <FiSend size={16} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
