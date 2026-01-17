'use client';

import { motion } from 'framer-motion';
import { MdOutlineMailOutline } from "react-icons/md";
import { FiLinkedin } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <footer className="py-8 px-4 border-t border-gray-800 relative z-10">
      <motion.section
        id="contact"
        className="py-20 px-4 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-2xl md:text-3xl font-bold mb-8 text-blue-400/70"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            Let's Work Together
          </motion.h2>

          <motion.p
            className="text-lg text-gray-400 mb-12"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.a
              href="mailto:elefuechima@gmail.com"
              className="px-4 py-2 bg-blue-400/70 rounded-lg font-semibold flex items-center gap-2"
              variants={itemVariants}
              whileHover={{
                backgroundColor: 'rgba(59, 130, 246, 0.9)',
                scale: 1.05,
                boxShadow: '0 10px 20px rgba(59, 130, 246, 0.3)',
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <MdOutlineMailOutline size={20} />
              Email Me
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/chima-elefue-46b4a4235/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-800 border border-blue-500/70 rounded-lg font-semibold flex items-center gap-2"
              variants={itemVariants}
              whileHover={{
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: 'rgba(59, 130, 246, 1)',
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <FiLinkedin size={20} />
              LinkedIn
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      <motion.div
        className="max-w-7xl mx-auto text-center text-gray-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="text-sm">&#169; {currentYear} Chima Elefue. All rights reserved.</p>
        <p className="text-sm mt-2">Designed with passion for creating impactful digital solutions</p>
      </motion.div>
    </footer>
  );
}