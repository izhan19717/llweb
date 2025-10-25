import { useEffect, useState, useCallback } from 'react';
import { useScroll, useTransform } from 'framer-motion';

interface UseParallaxOptions {
  speed?: number;
  offset?: number;
}

/**
 * Custom hook for parallax scroll effects
 * Optimized for 60fps performance with requestAnimationFrame
 */
export const useParallax = (options: UseParallaxOptions = {}) => {
  const { speed = 0.5, offset = 0 } = options;
  const { scrollY } = useScroll();
  
  // Transform scroll position to parallax offset
  const y = useTransform(
    scrollY,
    [0, 1000],
    [offset, offset + 1000 * speed]
  );

  return { y, scrollY };
};

/**
 * Hook for scroll progress tracking
 * Returns a value between 0 and 1 representing scroll progress
 */
export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY;
    const scrollableHeight = documentHeight - windowHeight;
    const scrollProgress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;
    
    setProgress(Math.min(Math.max(scrollProgress, 0), 1));
  }, []);

  useEffect(() => {
    // Use passive listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return progress;
};

/**
 * Hook for element-specific scroll progress
 * Returns progress (0-1) as element scrolls through viewport
 */
export const useElementScrollProgress = (elementRef: React.RefObject<HTMLElement>) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const element = elementRef.current;
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress as element moves through viewport
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const scrollProgress = 1 - (elementTop + elementHeight) / (windowHeight + elementHeight);
      
      setProgress(Math.min(Math.max(scrollProgress, 0), 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [elementRef]);

  return progress;
};
