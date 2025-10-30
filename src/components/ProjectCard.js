import { motion } from "framer-motion";

export default function ProjectCard({ title, description, tech, link }) {
  return (
    <motion.div
    id="projectcard"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="card shadow-sm border-0 p-4 mb-4"
    >
      <h5 className="fw-bold">{title}</h5>
      <p>{description}</p>
      <p className="text-muted"><strong>Tech:</strong> {tech}</p>
      <a href={link} target="_blank" rel="noreferrer" className="btn btn-dark btn-sm">
        View Project
      </a>
    </motion.div>
  );
}
