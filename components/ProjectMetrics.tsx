'use client';

import { motion } from 'framer-motion';

interface ProjectMetricsProps {
  project: {
    metrics: Array<{ label: string; value: string }>;
  };
}

export default function ProjectMetrics({ project }: ProjectMetricsProps) {
  const metricVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const metricItemVariants = {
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
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}
    >
      <h3 className="text-xl font-bold text-blue-400/70 mb-4">Impact Metrics</h3>
      <motion.div
        className="space-y-4"
        variants={metricVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {project.metrics.map((metric, index) => (
          <motion.div key={index} variants={metricItemVariants}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">{metric.label}</span>
              <span className="text-lg font-bold text-blue-400/70">{metric.value}</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-linear-to-r from-blue-500/70 to-blue-400/70 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1.5, delay: 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}