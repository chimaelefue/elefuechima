'use client';

import { motion } from 'framer-motion';

interface ExperienceCardProps {
  job: {
    role: string;
    company: string;
    period: string;
    location: string;
    highlights: string[];
  };
  index: number;
}

export default function ExperienceCard({ job, index }: ExperienceCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const highlightVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const highlightItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700/50"
      variants={cardVariants}
      whileInView="visible"
      initial="hidden"
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{
        borderColor: 'rgba(59, 130, 246, 0.3)',
        y: -5,
        boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)',
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <motion.div
        className="flex flex-col md:flex-row md:justify-between md:items-start mb-4"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div>
          <motion.h3
            className="text-2xl font-bold text-blue-400/70 mb-1"
            whileHover={{ color: 'rgba(59, 130, 246, 1)' }}
            transition={{ duration: 0.3 }}
          >
            {job.role}
          </motion.h3>
          <p className="text-xl text-gray-300">{job.company}</p>
        </div>

        <motion.div
          className="text-gray-400 mt-2 md:mt-0 md:text-right"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="font-semibold">{job.period}</p>
          <p className="text-sm">{job.location}</p>
        </motion.div>
      </motion.div>

      {/* Highlights */}
      <motion.ul
        className="space-y-3"
        variants={highlightVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {job.highlights.map((highlight, i) => (
          <motion.li
            key={i}
            className="flex items-start gap-3 text-gray-400"
            variants={highlightItemVariants}
            whileHover={{ x: 5, color: 'rgba(209, 213, 219, 1)' }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-blue-400/70 mt-1 shrink-0">&#9657;</span>
            <span>{highlight}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}