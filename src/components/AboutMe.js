import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <motion.div
    id="about"
      className="container text-center my-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h1 className="fw-bold">Waseem</h1>
      <p className="lead text-muted">
        Full Stack Developer skilled in Java, React.js, and Spring Boot. 
        Passionate about building interactive, scalable, and user-focused web applications.
      </p>
    </motion.div>
  );
}
