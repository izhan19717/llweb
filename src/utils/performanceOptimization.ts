/**
 * Performance optimization utilities for animations
 * Ensures smooth 60fps animations across all devices
 */

/**
 * Check if user prefers reduced motion
 * Respects accessibility preferences
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Throttle function for scroll events
 * Limits execution rate for better performance
 */
export const throttle = <T extends (...args: unknown[]) => void>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return function (this: unknown, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Debounce function for resize events
 * Delays execution until after events have stopped
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null;
  return function (this: unknown, ...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func.apply(this, args);
    };
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Request animation frame wrapper for smooth animations
 */
export const rafThrottle = <T extends (...args: unknown[]) => void>(
  func: T
): ((...args: Parameters<T>) => void) => {
  let rafId: number | null = null;
  return function (this: unknown, ...args: Parameters<T>) {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      func.apply(this, args);
      rafId = null;
    });
  };
};

/**
 * Check if element is in viewport
 * Useful for conditional animation triggering
 */
export const isInViewport = (element: HTMLElement, offset = 0): boolean => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= -offset &&
    rect.left >= -offset &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth) + offset
  );
};

/**
 * Get optimal animation duration based on distance
 * Longer distances get proportionally longer durations
 */
export const getOptimalDuration = (distance: number, baseSpeed = 1000): number => {
  // Calculate duration: distance / speed, clamped between 0.3s and 1.5s
  const duration = Math.abs(distance) / baseSpeed;
  return Math.max(0.3, Math.min(1.5, duration));
};

/**
 * Check if device supports smooth scrolling
 */
export const supportsSmoothScroll = (): boolean => {
  if (typeof window === 'undefined') return false;
  return 'scrollBehavior' in document.documentElement.style;
};

/**
 * Polyfill for smooth scroll behavior
 */
export const smoothScrollTo = (target: number, duration = 500): void => {
  const start = window.pageYOffset;
  const distance = target - start;
  const startTime = performance.now();

  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  };

  const scroll = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, start + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(scroll);
    }
  };

  requestAnimationFrame(scroll);
};

/**
 * Get device performance tier
 * Returns 'high', 'medium', or 'low' based on device capabilities
 */
export const getPerformanceTier = (): 'high' | 'medium' | 'low' => {
  if (typeof window === 'undefined') return 'medium';

  // Check for hardware concurrency (CPU cores)
  const cores = navigator.hardwareConcurrency || 2;
  
  // Check for device memory (if available)
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;

  // High-end: 8+ cores or 8GB+ RAM
  if (cores >= 8 || memory >= 8) return 'high';
  
  // Low-end: 2 cores or less, or 2GB or less RAM
  if (cores <= 2 || memory <= 2) return 'low';
  
  // Medium: everything else
  return 'medium';
};

/**
 * Get animation config based on performance tier
 */
export const getAnimationConfig = () => {
  const tier = getPerformanceTier();
  const reducedMotion = prefersReducedMotion();

  if (reducedMotion) {
    return {
      enableParallax: false,
      enableComplexAnimations: false,
      staggerDelay: 0,
      duration: 0.1,
    };
  }

  switch (tier) {
    case 'high':
      return {
        enableParallax: true,
        enableComplexAnimations: true,
        staggerDelay: 0.1,
        duration: 0.6,
      };
    case 'medium':
      return {
        enableParallax: true,
        enableComplexAnimations: false,
        staggerDelay: 0.05,
        duration: 0.4,
      };
    case 'low':
      return {
        enableParallax: false,
        enableComplexAnimations: false,
        staggerDelay: 0,
        duration: 0.2,
      };
  }
};
