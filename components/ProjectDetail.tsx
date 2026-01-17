'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft } from "react-icons/fi";
import ImageGallery from './ImageGallery';
import ProjectOverview from './ProjectOverview';
import ProjectFeatures from './ProjectFeatures';
import ProjectTech from './ProjectTech';
import ProjectInfo from './ProjectInfo';
import ProjectMetrics from './ProjectMetrics';
import { HiOutlineExternalLink } from "react-icons/hi";

interface ProjectDetailProps {
  project: {
    title: string;
    subtitle: string;
    fullDescription: string;
    images: string[];
    features: string[];
    tech: string[];
    metrics: Array<{ label: string; value: string }>;
    impact: string;
    role: string;
    duration: string;
    liveUrl: string | null;
  };
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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

  return (
    <motion.div
      className="fixed inset-0 bg-black/90 z-50 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex justify-between items-start mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.button
              onClick={onClose}
              className="flex items-center gap-2 text-blue-400/70 hover:text-blue-400 transition-colors"
              whileHover={{ x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiChevronLeft size={24} />
              <span>Back to Projects</span>
            </motion.button>

            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-4 py-2 bg-blue-400/70 hover:bg-blue-500 rounded-lg transition-all text-black font-semibold text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <HiOutlineExternalLink size={20} />
                View Live
              </motion.a>
            )}
          </motion.div>

          {/* Title Section */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-blue-400/70 mb-2">{project.title}</h1>
            <p className="text-xl text-gray-400">{project.subtitle}</p>
          </motion.div>

          {/* Image Gallery */}
          <ImageGallery images={project.images} currentIndex={currentImageIndex} setCurrentIndex={setCurrentImageIndex} />

          {/* Content Grid */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="lg:col-span-2 space-y-8">
              <ProjectOverview project={project} />
              <ProjectFeatures project={project} />
              <ProjectTech project={project} />
            </div>

            <div className="space-y-6">
              <ProjectInfo project={project} />
              <ProjectMetrics project={project} />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}