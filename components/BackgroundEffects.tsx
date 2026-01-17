'use client';

import { motion } from 'framer-motion';

interface BackgroundEffectsProps {
  mousePosition: { x: number; y: number };
}

export default function BackgroundEffects({ mousePosition }: BackgroundEffectsProps) {
  return (
    <>
      <motion.div
        className="pointer-events-none fixed w-60 h-60 rounded-full bg-blue-500/20 blur-3xl z-0"
        animate={{
          left: mousePosition.x - 120,
          top: mousePosition.y - 120,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 200,
          mass: 1,
        }}
      />
      <div className="fixed inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
    </>
  );
}