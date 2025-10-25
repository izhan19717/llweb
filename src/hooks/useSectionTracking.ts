import { useEffect, useRef } from 'react';
import { trackSectionView } from '../utils/analytics';

/**
 * Hook to track when a section comes into view
 * Uses Intersection Observer for efficient tracking
 * 
 * Requirement: 12.1 - Track page views and section data
 */
export const useSectionTracking = (sectionName: string, threshold: number = 0.5) => {
  const hasTracked = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || hasTracked.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTracked.current) {
            hasTracked.current = true;
            trackSectionView(sectionName);
          }
        });
      },
      {
        threshold,
        rootMargin: '0px',
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [sectionName, threshold]);

  return sectionRef;
};
