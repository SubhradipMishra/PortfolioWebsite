import React from "react";
import {
  SiReact,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiCplusplus,
  SiC,
  SiLeetcode,
  SiNextdotjs,
  SiDocker,
  SiRedis,
  SiApachekafka,
  SiGithubactions,
  SiRabbitmq,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";
import { FaAws } from "react-icons/fa6"; // ✅ Correct AWS Icon
import { motion } from "framer-motion";

const skills = [
  { name: "React", icon: <SiReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "CSS", icon: <SiCss3 /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express.js", icon: <SiExpress /> },
  { name: "Docker", icon: <SiDocker /> },
  { name: "Redis", icon: <SiRedis /> },
  { name: "RabbitMQ", icon: <SiRabbitmq /> },
  { name: "Kafka", icon: <SiApachekafka /> },
  { name: "AWS", icon: <FaAws /> }, // ✅ Fixed
  { name: "CI/CD", icon: <SiGithubactions /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Python", icon: <SiPython /> },
  { name: "C++", icon: <SiCplusplus /> },
  { name: "C", icon: <SiC /> },
  { name: "DSA", icon: <SiLeetcode /> },
  { name: "OOPs", icon: <FaCode /> },
  { name: "LLD", icon: <FaCode /> },
];

const Skill = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-black text-white overflow-hidden">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-blue-500 mb-12">My Skills</h2>

      {/* Moving Skills */}
      <motion.div
        className="flex flex-wrap justify-center gap-6 max-w-6xl"
        animate={{ x: [0, -50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        {skills.map((skill, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900/60 border border-gray-800 hover:border-blue-500 transition shadow-md hover:shadow-blue-500/20"
          >
            <span className="text-2xl text-blue-400">{skill.icon}</span>
            <span className="font-medium">{skill.name}</span>
          </div>
        ))}
      </motion.div>

      {/* Resume Button */}
      <div className="mt-16">
        <a
          href="/subhra_resume.pdf"
          download
          className="px-6 py-3 rounded-lg font-medium text-white border border-blue-500 hover:bg-blue-500 hover:text-black transition"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
};

export default Skill;
