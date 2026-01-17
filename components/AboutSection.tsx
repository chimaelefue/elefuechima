'use client';

import { motion } from 'framer-motion';
import { MdOutlineMailOutline } from "react-icons/md";
import { FiMapPin, FiPhone } from "react-icons/fi";

const contactItems = [
  { icon: FiMapPin, label: 'Lagos, Nigeria' },
  { icon: MdOutlineMailOutline, label: 'elefuechima@gmail.com' },
  { icon: FiPhone, label: '+234 906 576 3853' },
];

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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
    <section id="about" className="py-20 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-blue-400"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Profile Picture */}
            <motion.div
              className="lg:col-span-1 flex justify-center"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="relative group">
                <motion.div
                  className="absolute -inset-1 bg-linear-to-r from-blue-500/70 to-blue-600/70 rounded-2xl blur opacity-75"
                  animate={{ opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                    alt="Elefue Chima Rosemary"
                    className="w-64 h-64 object-cover rounded-2xl border-4 border-gray-800"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-linear-to-t from-charcoal-dark/60 to-transparent"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div
              className="md:col-span-2 space-y-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div variants={itemVariants}>
                <p className="text-lg text-gray-300 leading-relaxed">
                  I'm a passionate Software Engineer with 4 years of proven expertise in building scalable frontend solutions. My work has directly impacted government digital transformation across Nigeria and Kenya, serving over 6 Federal Ministries.
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-lg text-gray-300 leading-relaxed">
                  I specialize in enterprise content management, workflow automation, and translating complex requirements into intuitive user interfaces. My solutions have reduced processing times by up to 60% and improved communication efficiency by 30% across government agencies.
                </p>
              </motion.div>
            </motion.div>
          </div>

          <ContactInfo />
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfo() {
  const contactVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const contactItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
      variants={contactVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {contactItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            className="text-center p-3 bg-gray-800/50 rounded-xl border border-gray-700/30"
            variants={contactItemVariants}
            whileHover={{
              backgroundColor: 'rgba(55, 65, 81, 0.7)',
              borderColor: 'rgba(59, 130, 246, 0.5)',
              y: -5,
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
            >
              <Icon className="mx-auto mb-3 text-blue-400/70" size={32} />
            </motion.div>
            <p className="text-gray-300 font-semibold text-sm">{item.label}</p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}