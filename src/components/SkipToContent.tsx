import { useState, useEffect } from 'react';

/**
 * Skip to Content Link
 * Provides keyboard users a way to skip navigation and jump directly to main content
 * Meets WCAG 2.1 Level AA requirement for bypass blocks
 */
export const SkipToContent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Show skip link on Tab key press
      if (e.key === 'Tab') {
        setIsVisible(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus();
      mainContent.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href="#main-content"
      onClick={handleClick}
      onBlur={() => setIsVisible(false)}
      className={`
        fixed top-4 left-4 z-[100]
        px-6 py-3 
        bg-primary-600 text-white font-semibold rounded-lg
        focus:outline-none focus:ring-4 focus:ring-primary-300
        transition-all duration-200
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}
      `}
      style={{
        // Ensure it's only visible when focused
        clip: isVisible ? 'auto' : 'rect(0 0 0 0)',
        clipPath: isVisible ? 'none' : 'inset(50%)',
        height: isVisible ? 'auto' : '1px',
        width: isVisible ? 'auto' : '1px',
        overflow: isVisible ? 'visible' : 'hidden',
        whiteSpace: isVisible ? 'normal' : 'nowrap',
      }}
    >
      Skip to main content
    </a>
  );
};
