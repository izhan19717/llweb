import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Container } from './Container';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: 'white' | 'gray' | 'dark' | 'gradient-light' | 'gradient-dark';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  containerWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

const backgroundStyles = {
  white: 'bg-white',
  gray: 'bg-neutral-50',
  dark: 'bg-navy-900 text-white',
  'gradient-light': 'bg-gradient-to-b from-white to-primary-50',
  'gradient-dark': 'bg-gradient-to-b from-navy-900 to-navy-800 text-white',
};

const paddingStyles = {
  none: '',
  sm: 'py-8 sm:py-12',
  md: 'py-12 sm:py-16',
  lg: 'py-16 sm:py-24',
  xl: 'py-24 sm:py-32',
};

export const Section = forwardRef<HTMLElement, SectionProps>(({
  children,
  className = '',
  id,
  background = 'white',
  padding = 'lg',
  containerWidth = 'xl',
}, ref) => {
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`}
    >
      <Container maxWidth={containerWidth}>{children}</Container>
    </motion.section>
  );
});

Section.displayName = 'Section';
