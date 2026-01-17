'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";

export default function SocialLinks() {
  const links = [
    { icon: FiLinkedin, url: 'https://www.linkedin.com/in/chima-elefue-46b4a4235/', label: 'LinkedIn' },
    { icon: FiGithub, url: 'https://github.com/elefuechima', label: 'GitHub' },
    { icon: MdOutlineMailOutline, url: 'mailto:elefuechima@gmail.com', label: 'Email' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="flex justify-center gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <motion.a
            key={link.label}
            href={link.url}
            target={link.url.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={link.label}
            className="p-3 bg-gray-800 rounded-full transition-all duration-300"
            variants={itemVariants}
            whileHover={{
              backgroundColor: '#2563eb',
              scale: 1.1,
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon size={24} className="transition-colors duration-300" />
          </motion.a>
        );
      })}
    </motion.div>
  );
}