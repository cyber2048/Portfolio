import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
    id="contact"
      className="container text-center my-5"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="fw-bold mb-3">Contact</h2>
      <p className="text-muted">
        📧 waseemhasan999@gmail.com <br />
        💼 <a href="https://linkedin.com/in/waseemhasanwise" target="_blank" rel="noreferrer">LinkedIn</a> | 
        🧑‍💻 <a href="https://github.com/cyber2048" target="_blank" rel="noreferrer"> GitHub</a>
      </p>
    </motion.div>
  );
}
