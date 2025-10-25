import { motion, Variants } from 'framer-motion';
import { ReactNode } from 'react';
import { fadeIn, viewportSettings } from '../utils/animations';

interface ScrollRevealProps {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  viewport?: {
    once?: boolean;
    margin?: string;
    amount?: number;
  };
}

/**
 * Wrapper component for scroll-triggered animations
 * Provides consistent animation behavior across the site
 */
export const ScrollReveal = ({
  children,
  variants = fadeIn,
  delay = 0,
  className = '',
  viewport = viewportSettings,
}: ScrollRevealProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
