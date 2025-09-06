import React from "react";
import { FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="min-h-screen bg-black px-4 sm:px-6 py-20 sm:py-24 text-white flex flex-col items-center gap-16 sm:gap-20 overflow-x-hidden">
      {/* Section Header */}
      <motion.h2
        initial={{ y: -40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl font-bold text-blue-400 text-center mb-6 sm:mb-8"
      >
        Contact Me
      </motion.h2>

      {/* Contact Content */}
      <div className="flex flex-col lg:flex-row justify-center gap-10 sm:gap-16 w-full max-w-6xl px-2 sm:px-4">
        {/* Contact Info */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full max-w-md bg-blue-900/20 border border-blue-500/40 backdrop-blur-md p-6 sm:p-10 rounded-xl shadow-lg space-y-8 min-w-0 break-words"
        >
          <div className="flex items-start gap-4">
            <FaLinkedin className="text-3xl sm:text-4xl text-blue-400 flex-shrink-0" />
            <a
              href="https://www.linkedin.com/in/subhradip-mishra-253258296/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base sm:text-lg md:text-xl text-blue-300 hover:text-blue-500 transition break-words"
            >
              linkedin.com/in/subhradip-mishra-253258296
            </a>
          </div>

          <div className="flex items-start gap-4">
            <FaEnvelope className="text-2xl sm:text-3xl text-blue-400 flex-shrink-0" />
            <a
              href="mailto:mishrasubhradip2005@gmail.com"
              className="text-base sm:text-lg md:text-xl text-blue-300 hover:text-blue-500 transition break-all"
            >
              mishrasubhradip2005@gmail.com
            </a>
          </div>

          <div className="flex items-start gap-4">
            <FaPhone className="text-2xl sm:text-3xl text-blue-400 flex-shrink-0" />
            <a
              href="tel:+919732594577"
              className="text-base sm:text-lg md:text-xl text-blue-300 hover:text-blue-500 transition"
            >
              +91 9732594577
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="w-full max-w-md bg-blue-900/10 border border-blue-500/30 rounded-xl p-6 sm:p-8 shadow-md space-y-5 sm:space-y-6 min-w-0"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-blue-300 mb-2 sm:mb-4">
            Send a Message
          </h3>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-lg bg-black/70 text-white placeholder-blue-300 border border-blue-500/40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 rounded-lg bg-black/70 text-white placeholder-blue-300 border border-blue-500/40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            required
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full px-4 py-3 rounded-lg bg-black/70 text-white placeholder-blue-300 border border-blue-500/40 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            required
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-500 transition text-sm sm:text-base"
          >
            Send Message 🚀
          </motion.button>
        </motion.form>
      </div>

      {/* Footer */}
      <footer className="mt-10 sm:mt-12 text-center text-gray-400 text-xs sm:text-sm space-y-3 sm:space-y-4 px-2 break-words">
        <p>
          &copy; {new Date().getFullYear()} Subhradip Mishra —{" "}
          <a
            href="mailto:mishrasubhradip2005@gmail.com"
            className="hover:text-blue-400 transition break-all"
          >
            mishrasubhradip2005@gmail.com
          </a>
        </p>
        <div className="flex justify-center gap-5 sm:gap-6 text-blue-400 text-xl sm:text-2xl">
          <motion.a
            href="https://www.linkedin.com/in/subhradip-mishra-253258296/"
            target="_blank"
            whileHover={{ y: -4 }}
            className="hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </motion.a>
          <motion.a
            href="mailto:mishrasubhradip2005@gmail.com"
            whileHover={{ y: -4 }}
            className="hover:text-blue-500 transition"
          >
            <FaEnvelope />
          </motion.a>
          <motion.a
            href="tel:+919732594577"
            whileHover={{ y: -4 }}
            className="hover:text-blue-500 transition"
          >
            <FaPhone />
          </motion.a>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
