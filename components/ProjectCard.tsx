'use client';

import { motion } from 'framer-motion';
import { FiTarget } from "react-icons/fi";

interface ProjectCardProps {
  project: {
    title: string;
    subtitle: string;
    description: string;
    images: string[];
    impact: string;
    tech: string[];
  };
  onSelect: (project: any) => void;
  index: number;
}

export default function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const imageVariants = {
    hover: { scale: 1.1 },
  };

  const overlayVariants = {
    initial: { opacity: 0.6 },
    hover: { opacity: 0.4 },
  };

  return (
    <motion.div
      onClick={() => onSelect(project)}
      className="group bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 cursor-pointer"
      variants={cardVariants}
      whileHover={{
        borderColor: 'rgba(59, 130, 246, 0.5)',
        y: -10,
        boxShadow: '0 15px 40px rgba(59, 130, 246, 0.3)',
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Section */}
      <div className="h-56 overflow-hidden relative">
        <motion.img
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full object-cover"
          variants={imageVariants}
          whileHover="hover"
          transition={{ duration: 0.7 }}
        />

        <motion.div
          className="absolute inset-0 bg-linear-to-t from-charcoal-dark via-charcoal-dark/40 to-transparent"
          variants={overlayVariants}
          initial="initial"
          whileHover="hover"
          transition={{ duration: 0.5 }}
        />

        <motion.div
          className="absolute bottom-4 right-4 bg-blue-500/55 text-white px-3 py-1 rounded-full text-sm font-semibold"
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          View Details →
        </motion.div>
      </div>

      {/* Content Section */}
      <motion.div
        className="p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <motion.h3
          className="text-xl font-bold mb-2 text-blue-400/70"
          whileHover={{ color: 'rgba(59, 130, 246, 1)' }}
          transition={{ duration: 0.3 }}
        >
          {project.title}
        </motion.h3>

        <p className="text-sm text-gray-400 mb-3">{project.subtitle}</p>
        <p className="text-gray-400 mb-4 text-sm line-clamp-3">{project.description}</p>

        {/* Tech Tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {project.tech.slice(0, 3).map((tech, i) => (
            <motion.span
              key={i}
              className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs text-blue-300"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(59, 130, 246, 0.3)' }}
              transition={{ duration: 0.2 }}
            >
              {tech}
            </motion.span>
          ))}
          {project.tech.length > 3 && (
            <motion.span
              className="px-3 py-1 bg-gray-700/50 rounded-full text-xs text-gray-400"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(55, 65, 81, 0.7)' }}
              transition={{ duration: 0.2 }}
            >
              +{project.tech.length - 3} more
            </motion.span>
          )}
        </motion.div>

        {/* Impact */}
        <motion.div
          className="text-sm text-green-400/70 font-semibold flex items-center gap-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ color: 'rgba(74, 222, 128, 1)' }}
        >
          <FiTarget size={16} />
          {project.impact}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}