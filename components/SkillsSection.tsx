'use client';

import { motion } from 'framer-motion';
import { Skill } from "@/data/portfolio";

interface SkillsSectionProps {
  skills: Skill[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const skillCardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  const expertiseVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.4,
      },
    },
  };

  const expertiseItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const additionalExpertise = [
    "Agile/Scrum",
    "Git/GitHub",
    "REST APIs",
    "Responsive Design",
    "Web Performance",
    "Component Libraries",
    "State Management",
    "Cross-browser Compatibility",
  ];

  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-blue-400/70"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Technical Skills
        </motion.h2>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map(({ name, icon: Icon }) => (
            <motion.div
              key={name}
              className="group bg-gray-800/30 backdrop-blur-sm rounded-xl p-2 border border-gray-700/50 flex items-center gap-3"
              variants={skillCardVariants}
              whileHover={{
                borderColor: 'rgba(59, 130, 246, 0.5)',
                backgroundColor: 'rgba(31, 41, 55, 0.5)',
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-12 h-12 bg-linear-to-br from-blue-500/20 to-blue-600/20 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  whileHover={{ rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                >
                  <Icon
                    size={28}
                    className="text-blue-400/70 group-hover:text-blue-400 transition-colors"
                  />
                </motion.div>
              </motion.div>

              <motion.h3
                className="text-gray-200 font-semibold"
                whileHover={{ color: 'rgba(59, 130, 246, 1)' }}
                transition={{ duration: 0.3 }}
              >
                {name}
              </motion.h3>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Expertise Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h3
            className="text-2xl font-bold text-blue-400/70 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            Additional Expertise
          </motion.h3>

          <motion.div
            className="flex flex-wrap justify-center gap-3"
            variants={expertiseVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {additionalExpertise.map((item) => (
              <motion.span
                key={item}
                className="px-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-full text-gray-300"
                variants={expertiseItemVariants}
                whileHover={{
                  borderColor: 'rgba(59, 130, 246, 0.5)',
                  color: 'rgba(59, 130, 246, 1)',
                  backgroundColor: 'rgba(30, 41, 59, 0.7)',
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}