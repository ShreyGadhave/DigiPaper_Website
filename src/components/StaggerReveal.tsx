'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
};

export function StaggerReveal({
  children,
  className,
  staggerDelay = 0.06,
  y = 24,
  duration = 0.45,
  once = true
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: '-40px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.08
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}

export function staggerChildVariants(staggerDelay = 0.06, y = 24, duration = 0.45) {
  return {
    hidden: { opacity: 0, y },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: [0.25, 0.1, 0.25, 1],
        delay: i * staggerDelay
      }
    })
  };
}
