'use client';

import { motion } from 'framer-motion';
import { HiOutlineChevronDown } from "react-icons/hi";
import SocialLinks from './SocialLinks';

interface HeroSectionProps {
  scrollY: number;
}

export default function HeroSection({ scrollY }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-4 overflow-hidden pt-16">
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-40 right-20 w-3 h-3 bg-blue-500 rounded-full"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          delay: 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 left-1/4 w-2 h-2 bg-blue-500 rounded-full"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          delay: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-40 right-1/4 w-2 h-2 bg-blue-500 rounded-full"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          delay: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="text-center z-10 space-y-6 max-w-4xl"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          opacity: 1 - scrollY / 700,
        }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Avatar Circle */}
        <motion.div className="relative inline-block lg:mt-4" variants={itemVariants}>
          <motion.div
            className="w-48 h-48 mx-auto rounded-full bg-linear-to-br from-blue-500/30 to-blue-500/40 p-1"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-full h-full rounded-full bg-charcoal-dark flex items-center justify-center text-5xl font-bold text-[#60A5FAB3]">
              CE
            </div>
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-7xl font-bold text-blue-400/70 tracking-tight"
          variants={itemVariants}
        >
          CHIMA ELEFUE
        </motion.h1>

        {/* Subheading */}
        <motion.p className="text-xl md:text-2xl text-gray-400" variants={itemVariants}>
          Software Engineer
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          4 years of expertise building scalable frontend solutions serving 6+ Federal Ministries across Nigeria and Kenya
        </motion.p>

        {/* Social Links */}
        <motion.div variants={itemVariants}>
          <SocialLinks />
        </motion.div>

        {/* Scroll Down Arrow */}
        <motion.a
          href="#about"
          className="inline-block mt-8 lg:mt-1"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <HiOutlineChevronDown size={32} className="text-blue-400" />
        </motion.a>
      </motion.div>
    </section>
  );
}