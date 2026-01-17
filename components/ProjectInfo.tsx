'use client';

import { motion } from 'framer-motion';
import { BiBriefcaseAlt } from "react-icons/bi";
import { FiCalendar } from "react-icons/fi";

interface ProjectInfoProps {
  project: {
    role: string;
    duration: string;
  };
}

export default function ProjectInfo({ project }: ProjectInfoProps) {
  const infoVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const infoItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
    >
      <h3 className="text-xl font-bold text-blue-400/70 mb-4">Project Info</h3>
      <motion.div
        className="space-y-4"
        variants={infoVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={infoItemVariants}>
          <div className="flex items-center gap-2 text-gray-400 mb-1">
            <BiBriefcaseAlt size={18} />
            <span className="text-sm">Role</span>
          </div>
          <p className="text-gray-200 font-semibold">{project.role}</p>
        </motion.div>

        <motion.div variants={infoItemVariants}>
          <div className="flex items-center gap-2 text-gray-400 mb-1">
            <FiCalendar size={18} />
            <span className="text-sm">Duration</span>
          </div>
          <p className="text-gray-200 font-semibold">{project.duration}</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}