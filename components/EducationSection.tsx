'use client';

import { motion } from 'framer-motion';
import { Education } from "@/data/portfolio";

interface EducationSectionProps {
    education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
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

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="education" className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-blue-400/70"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Education
        </motion.h2>

        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {education.map(({ title, institution, period, icon: Icon }, index) => (
            <motion.div
              key={title}
              className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
              variants={cardVariants}
              whileHover={{
                borderColor: 'rgba(59, 130, 246, 0.3)',
                y: -5,
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)',
              }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-start gap-4">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                >
                  <Icon className="text-blue-400/70 shrink-0" size={32} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.h3
                    className="text-xl font-bold text-blue-400/70 mb-1"
                    whileHover={{ color: 'rgba(59, 130, 246, 1)' }}
                    transition={{ duration: 0.3 }}
                  >
                    {title}
                  </motion.h3>
                  <p>{institution}</p>
                  <p className="text-gray-400 text-sm mt-1">{period}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
