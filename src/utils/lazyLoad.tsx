import { lazy, Suspense, ComponentType } from 'react';

/**
 * Lazy load component with loading fallback
 * Improves initial bundle size by code-splitting components
 */
export function lazyLoadComponent<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  fallback: React.ReactNode = null
) {
  const LazyComponent = lazy(importFunc);

  return (props: React.ComponentProps<T>) => (
    <Suspense fallback={fallback}>
      <LazyComponent {...props} />
    </Suspense>
  );
}

/**
 * Loading skeleton for sections
 */
export const SectionLoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-50">
    <div className="animate-pulse space-y-4 w-full max-w-4xl px-4">
      <div className="h-8 bg-neutral-200 rounded w-3/4"></div>
      <div className="h-4 bg-neutral-200 rounded w-full"></div>
      <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
    </div>
  </div>
);

/**
 * Minimal loading fallback for faster perceived performance
 */
export const MinimalLoadingFallback = () => (
  <div className="min-h-[50vh]" aria-label="Loading content" />
);
