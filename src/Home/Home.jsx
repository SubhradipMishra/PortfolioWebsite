import React from "react";
import { motion } from "framer-motion";

const letters = Array.from("Hi, I'M SUBH");

// Container for staggered reveal
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
};

// Blue letters (for your name highlight)
const blueLetter = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    color: "#3b82f6", // Tailwind blue-500
    transition: {
      y: { type: "spring", stiffness: 500, damping: 25 },
      opacity: { duration: 0.3 },
    },
  },
};

// White letters
const whiteLetter = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, color: "#ffffff" },
};

// Animated Heading
const AnimatedHeading = () => (
  <motion.h1
    variants={container}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }} // 👈 reveal on scroll
    className="mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold flex flex-wrap justify-center md:justify-start gap-1"
  >
    {letters.map((char, i) => {
      const isBlue = ["S", "U", "B", "H"].includes(char.toUpperCase());
      return (
        <motion.span
          key={i}
          variants={isBlue ? blueLetter : whiteLetter}
          className={isBlue ? "text-blue-500" : "text-white"}
        >
          {char}
        </motion.span>
      );
    })}
  </motion.h1>
);

const Home = () => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-4 sm:px-6 md:px-10 pt-24 gap-10 md:gap-16 lg:gap-20 overflow-x-hidden"
    >
      {/* Left Text Section */}
      <div className="flex flex-col items-center md:items-start max-w-xl sm:max-w-2xl text-center md:text-left space-y-5 sm:space-y-6 min-w-0">
        <AnimatedHeading />

        {/* Intro Lines */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed break-words"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          I'm a passionate{" "}
          <span className="text-blue-400 font-semibold">Web Developer</span> and{" "}
          <span className="text-blue-400 font-semibold">DSA Enthusiast</span>{" "}
          focused on building clean, scalable, and impactful digital solutions.
        </motion.p>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed break-words"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
        >
          I specialize in{" "}
          <span className="text-blue-400 font-semibold">
            React, Next.js, Node.js
          </span>{" "}
          and cloud platforms like{" "}
          <span className="text-blue-400 font-semibold">AWS, Docker, Kafka</span>.
        </motion.p>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed break-words"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          I enjoy solving{" "}
          <span className="text-blue-400 font-semibold">DSA problems</span> and
          designing{" "}
          <span className="text-blue-400 font-semibold">
            high-performance systems
          </span>
          .
        </motion.p>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed break-words"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Always eager to learn, collaborate, and create{" "}
          <span className="text-blue-400 font-semibold">impactful products</span>{" "}
          that solve real-world challenges.
        </motion.p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4">
          <motion.a
            href="/project"
            className="px-5 sm:px-6 py-2 sm:py-3 bg-blue-500 text-white text-sm sm:text-base font-semibold rounded-lg shadow-md hover:bg-blue-600 hover:shadow-blue-500/50 transition whitespace-nowrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Projects
          </motion.a>
          <motion.a
            href="/subhra_resume.pdf"
            download
            className="px-5 sm:px-6 py-2 sm:py-3 bg-gray-800 text-white text-sm sm:text-base font-semibold rounded-lg shadow-md hover:bg-gray-700 hover:shadow-gray-500/50 transition whitespace-nowrap"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </motion.a>
        </div>
      </div>

      {/* Right Code Section */}
      <motion.div
        className="bg-[#0f172a] border border-blue-500/30 rounded-xl shadow-lg p-4 sm:p-6 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-[500px] font-mono text-xs sm:text-sm md:text-base leading-relaxed text-left overflow-auto max-h-[350px] sm:max-h-[450px] md:max-h-[500px] min-w-0"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p>
          <span className="text-pink-500">const</span>{" "}
          <span className="text-white">coder</span> = {"{"}
        </p>
        <p className="ml-4 text-blue-400">
          name: <span className="text-yellow-400">'Subh'</span>,
        </p>
        <p className="ml-4 text-blue-400">
          skills: [
          <span className="text-yellow-400">'React'</span>,{" "}
          <span className="text-yellow-400">'Next.js'</span>,{" "}
          <span className="text-yellow-400">'Node.js'</span>,{" "}
          <span className="text-yellow-400">'MongoDB'</span>,{" "}
          <span className="text-yellow-400">'AWS'</span>,{" "}
          <span className="text-yellow-400">'Docker'</span>,{" "}
          <span className="text-yellow-400">'Redis'</span>,{" "}
          <span className="text-yellow-400">'Kafka'</span>],
        </p>
        <p className="ml-4 text-blue-400">
          hardWorker: <span className="text-green-400">true</span>,
        </p>
        <p className="ml-4 text-blue-400">
          problemSolver: <span className="text-green-400">true</span>,
        </p>
        <p className="ml-4 text-blue-400">
          openToLearn: <span className="text-green-400">true</span>,
        </p>
        <p className="ml-4 text-blue-400">
          hireable: <span className="text-green-400">function</span>() {"{"}
        </p>
        <p className="ml-8 text-white">return (</p>
        <p className="ml-12 text-cyan-400">this.hardWorker &&</p>
        <p className="ml-12 text-cyan-400">this.problemSolver &&</p>
        <p className="ml-12 text-cyan-400">this.skills.includes("React") &&</p>
        <p className="ml-12 text-cyan-400">this.skills.includes("Next.js") &&</p>
        <p className="ml-12 text-cyan-400">this.skills.includes("Problem Solving")</p>
        <p className="ml-8 text-white">);</p>
        <p className="ml-4 text-blue-400">{"}"},</p>
        <p>{"}"}</p>
      </motion.div>
    </motion.main>
  );
};

export default Home;
