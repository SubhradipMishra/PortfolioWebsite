import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "MyTube",
    tech: [
      "Node.js",
      "Next.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "TypeScript",
      "AWS S3",
      "Redis",
      "Kafka",
      "RabbitMQ",
      "AntD",
      "Tailwind",
      "Framer Motion",
    ],
    desc: "A microservices-based video platform like YouTube where users can create channels, upload videos, like, comment, and get automatic recommendations. All services are built with self-made CLI tools.",
    link: "https://github.com/SubhradipMishra/mytube-monorepo",
  },
  {
    title: "LitVault",
    tech: [
      "React",
      "Tailwind",
      "Framer Motion",
      "MongoDB",
      "Mongoose",
      "Node.js",
      "Express",
      "AWS S3",
      "Razorpay",
    ],
    desc: "An ebook reading and selling platform with admin & user roles. Admin adds ebooks & categories via CLI-based tools, while users can purchase and read books with product-level security.",
    link: "#",
  },
  {
    title: "Crop Health Detection (Group Project)",
    tech: ["Python", "NumPy", "Kaggle Dataset", "Image Classification", "Streamlit"],
    desc: "A machine learning project to classify crop health by analyzing leaf images. Helps farmers identify crop diseases early with an ML-based model.",
    link: "#",
  },
  {
    title: "ShareKit",
    tech: [
      "HTML",
      "CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "SMTP",
      "Tailwind",
      "Razorpay",
    ],
    desc: "A file sharing platform where users can upload, manage, and share files via email. Includes storage upgrade via payment integration.",
    link: "https://github.com/SubhradipMishra/ShareKit",
  },
];

const Project = () => {
  return (
    <section className="min-h-screen pt-24 pb-16 px-6 bg-black text-white">
      <h2 className="text-4xl font-bold text-center mb-14 text-blue-400">My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <div className="rounded-xl p-6 bg-black border border-blue-500/30 shadow-md transition-all duration-300 hover:shadow-blue-500/40 hover:border-blue-500">
              <h3 className="text-2xl font-semibold mb-2 text-blue-400">{project.title}</h3>
              <p className="text-gray-300 mb-3">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-blue-600/20 text-blue-400 px-3 py-1 text-sm rounded-full border border-blue-400/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-blue-400 text-blue-400 hover:bg-blue-500 hover:text-black rounded transition"
              >
                View <FaExternalLinkAlt size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Project;
