'use client';

import { motion } from 'framer-motion';

interface ProjectTechProps {
  project: {
    tech: string[];
  };
}

export default function ProjectTech({ project }: ProjectTechProps) {
  const techVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const techItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
    >
      <h2 className="text-2xl font-bold text-blue-400/70 mb-4">Technologies Used</h2>
      <motion.div
        className="flex flex-wrap gap-3"
        variants={techVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {project.tech.map((tech, index) => (
          <motion.span
            key={index}
            className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-300"
            variants={techItemVariants}
            whileHover={{
              backgroundColor: 'rgba(59, 130, 246, 0.3)',
              scale: 1.05,
            }}
            whileTap={{ scale: 0.95 }}
          >
            {tech}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}