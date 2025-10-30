import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projectList = [
    {
      title: "KanjiFlash",
      description:
        "A full-stack web app for learning Japanese Kanji using React.js and Node.js with MongoDB. Displays Kanji with meanings, kana, romaji, hints, and JLPT levels.",
      tech: "React.js, Node.js, Express, MongoDB, Render",
      link: "https://kanji-flash-frontend.onrender.com"
    },
    {
      title: "KanjiTab (Chrome Extension)",
      description:
        "A Chrome extension that shows a random Kanji on every new tab with its meaning, kana, romaji, hint, and JLPT level from a Node.js + MongoDB API.",
      tech: "JavaScript, Node.js, MongoDB, Chrome Extensions API",
      link: "https://github.com/cyber2048/kanji-tab-v1.git"
    },
    {
      title: "Student Alumni Interaction Portal",
      description:
        "A microservices-based web app for student-alumni networking. Built 4 services (3 in .NET, 1 in Spring Boot) with React.js frontend and MySQL integration.",
      tech: "React.js, .NET Core, Spring Boot, MySQL, API Gateway, Eureka",
      link: "https://github.com/cyber2048/student-alumni-portal"
    }
  ];

  return (
    <motion.div
    id="projects"
      className="container my-5"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="fw-bold text-center mb-4">Projects</h2>
      {projectList.map((p, i) => (
        <ProjectCard key={i} {...p} />
      ))}
    </motion.div>
  );
}
