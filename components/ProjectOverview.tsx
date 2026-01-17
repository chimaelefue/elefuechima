'use client';

import { motion } from 'framer-motion';

interface ProjectOverviewProps {
  project: {
    fullDescription: string;
  };
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <motion.div
      className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
    >
      <h2 className="text-2xl font-bold text-blue-400/70 mb-4">Overview</h2>
      <p className="text-gray-300 leading-relaxed">{project.fullDescription}</p>
    </motion.div>
  );
}


