'use client';

import { motion } from 'framer-motion';

interface ProjectFeaturesProps {
  project: {
    features: string[];
  };
}

export default function ProjectFeatures({ project }: ProjectFeaturesProps) {
  const featureVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const featureItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
    >
      <h2 className="text-2xl font-bold text-blue-400/70 mb-4">Key Features</h2>
      <motion.ul
        className="space-y-3"
        variants={featureVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {project.features.map((feature, index) => (
          <motion.li
            key={index}
            className="flex items-start gap-3 text-gray-300"
            variants={featureItemVariants}
          >
            <span className="text-blue-400/70 mt-1 shrink-0">&#9657;</span>
            <span>{feature}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}