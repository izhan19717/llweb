import { ImgHTMLAttributes, useState, useEffect, useRef } from 'react';

interface ResponsiveImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  webpSrc?: string;
}

/**
 * ResponsiveImage component with WebP support, lazy loading, and fallback handling
 * Automatically uses WebP format when available with fallback to original format
 */
export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  sizes = '100vw',
  className = '',
  loading = 'lazy',
  priority = false,
  webpSrc,
  ...props
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Generate WebP source if not provided
  const getWebPSrc = (originalSrc: string): string => {
    if (webpSrc) return webpSrc;
    const lastDotIndex = originalSrc.lastIndexOf('.');
    if (lastDotIndex === -1) return originalSrc;
    return `${originalSrc.substring(0, lastDotIndex)}.webp`;
  };

  // Intersection Observer for lazy loading below-fold images
  useEffect(() => {
    if (priority || loading === 'eager') {
      setIsLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsLoaded(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [priority, loading]);

  // Fallback placeholder if image fails to load
  const handleImageError = () => {
    setImageError(true);
  };

  if (imageError) {
    return (
      <div 
        className={`bg-neutral-100 flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-12 h-12 text-neutral-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    );
  }

  // Use picture element for WebP with fallback
  const webpSource = getWebPSrc(src);
  const shouldLoad = isLoaded || priority;

  return (
    <picture ref={imgRef as any}>
      {/* WebP source for modern browsers */}
      {shouldLoad && (
        <source
          type="image/webp"
          srcSet={webpSource}
          sizes={sizes}
        />
      )}
      
      {/* Fallback to original format */}
      <img
        src={shouldLoad ? src : 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : loading}
        onError={handleImageError}
        className={`${className} ${!shouldLoad ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}
        decoding="async"
        {...props}
      />
    </picture>
  );
};
