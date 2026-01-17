'use client';

import { motion } from 'framer-motion';

interface ImageGalleryProps {
  images: string[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
}

export default function ImageGallery({ images, currentIndex, setCurrentIndex }: ImageGalleryProps) {
  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="relative h-96 rounded-2xl overflow-hidden mb-4 group">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Project image ${currentIndex + 1}`}
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal-dark/80 to-transparent"></div>
      </div>

      <motion.div
        className="flex gap-4 overflow-x-auto pb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {images.map((img, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`shrink-0 w-24 h-24 rounded-lg overflow-hidden ${
              currentIndex === index ? 'ring-2 ring-blue-400' : 'opacity-50 hover:opacity-100'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={currentIndex === index ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
