import React from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaStar } from "react-icons/fa";

const achievements = [
  {
    title: "2nd Position in CodeWar 5.0",
    desc: "Secured 2nd place in CodeWar 5.0 organized by IEEE and Coding Ninjas.",
    icon: <FaTrophy />,
    date: "2024",
  },
  {
    title: "1614 LeetCode Contest Rating",
    desc: "Achieved a LeetCode contest rating of 1614 with consistent performance.",
    icon: <FaStar />,
    date: "Present",
  },
];

const Achievement = () => {
  return (
    <section className="min-h-screen bg-black px-6 py-24 text-white flex flex-col items-center justify-center">
      
      {/* Section Header */}
      <motion.h2
        className="text-5xl font-bold text-blue-400 mb-16 text-center"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Achievements
      </motion.h2>

      {/* Timeline Section */}
      <div className="relative max-w-xl pl-8 before:absolute before:top-0 before:left-4 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-blue-400 before:via-blue-500 before:to-blue-700 before:rounded-full before:animate-pulse">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            className="relative pl-12 mb-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Icon */}
            <div className="absolute left-0 top-2 w-8 h-8 bg-blue-500 text-black flex items-center justify-center rounded-full shadow-lg border-2 border-white">
              {item.icon}
            </div>

            {/* Achievement Box */}
            <div className="bg-blue-900/30 backdrop-blur-md p-5 rounded-xl shadow-md hover:shadow-blue-400/40 transition duration-300">
              <h3 className="text-2xl font-semibold text-blue-300">{item.title}</h3>
              <span className="text-sm text-gray-400 italic">{item.date}</span>
              <p className="text-gray-300 mt-2">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievement;
