import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

interface ParallaxWrapperProps {
  children: ReactNode;
  speed?: number;
  className?: string;
  offset?: number;
}

/**
 * Wrapper component for parallax scroll effects
 * Optimized for smooth 60fps performance
 */
export const ParallaxWrapper = ({
  children,
  speed = 0.5,
  className = '',
  offset = 0,
}: ParallaxWrapperProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Transform scroll progress to y position
  const y = useTransform(scrollYProgress, [0, 1], [offset, offset + 100 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

/**
 * Horizontal parallax wrapper
 */
export const ParallaxWrapperHorizontal = ({
  children,
  speed = 0.5,
  className = '',
  offset = 0,
}: ParallaxWrapperProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Transform scroll progress to x position
  const x = useTransform(scrollYProgress, [0, 1], [offset, offset + 100 * speed]);

  return (
    <motion.div ref={ref} style={{ x }} className={className}>
      {children}
    </motion.div>
  );
};

/**
 * Scale parallax wrapper - scales element as you scroll
 */
export const ParallaxScale = ({
  children,
  scaleRange = [0.8, 1],
  className = '',
}: {
  children: ReactNode;
  scaleRange?: [number, number];
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleRange[0], 1, scaleRange[1]]);

  return (
    <motion.div ref={ref} style={{ scale }} className={className}>
      {children}
    </motion.div>
  );
};

/**
 * Opacity parallax wrapper - fades element as you scroll
 */
export const ParallaxOpacity = ({
  children,
  opacityRange = [0, 1],
  className = '',
}: {
  children: ReactNode;
  opacityRange?: [number, number];
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [opacityRange[0], 1, opacityRange[1]]);

  return (
    <motion.div ref={ref} style={{ opacity }} className={className}>
      {children}
    </motion.div>
  );
};
