/**
 * Analytics utility for tracking user interactions and events
 * Supports both Plausible Analytics (privacy-friendly, GDPR-compliant) and Google Analytics
 * 
 * Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6
 */

// Analytics event types
export type AnalyticsEventCategory = 
  | 'Engagement' 
  | 'Conversion' 
  | 'Navigation' 
  | 'Scroll'
  | 'Error';

export interface AnalyticsEvent {
  category: AnalyticsEventCategory;
  action: string;
  label?: string;
  value?: number;
  props?: Record<string, string | number | boolean>;
}

// Plausible Analytics types
declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string | number | boolean> }) => void;
    gtag?: (command: string, ...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Initialize analytics tracking
 * This should be called once when the app loads
 */
export const initAnalytics = (): void => {
  // Analytics is initialized via script tags in index.html
  // This function can be used for any additional setup
  
  if (import.meta.env.DEV) {
    console.log('[Analytics] Initialized in development mode');
  }
};

/**
 * Track a custom event
 * Works with both Plausible and Google Analytics
 */
export const trackEvent = (event: AnalyticsEvent): void => {
  const { category, action, label, value, props } = event;
  
  // Create event name for Plausible (format: "Category: Action")
  const eventName = `${category}: ${action}`;
  
  // Combine all metadata
  const eventProps = {
    ...props,
    ...(label && { label }),
    ...(value !== undefined && { value }),
  };

  // Track with Plausible (privacy-friendly, GDPR-compliant by default)
  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: eventProps });
    
    if (import.meta.env.DEV) {
      console.log('[Analytics] Plausible event:', eventName, eventProps);
    }
  }

  // Track with Google Analytics (if configured)
  if (typeof window.gtag === 'function') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
      ...props,
    });
    
    if (import.meta.env.DEV) {
      console.log('[Analytics] GA4 event:', action, { category, label, value, ...props });
    }
  }

  // Development fallback
  if (import.meta.env.DEV && !window.plausible && !window.gtag) {
    console.log('[Analytics] Event (no tracker):', eventName, eventProps);
  }
};

/**
 * Track CTA button clicks
 * Requirement: 12.2
 */
export const trackCTAClick = (ctaLabel: string, location: string): void => {
  trackEvent({
    category: 'Engagement',
    action: 'CTA Click',
    label: ctaLabel,
    props: {
      location,
      cta_type: 'button',
    },
  });
};

/**
 * Track form submissions
 * Requirement: 12.2
 */
export const trackFormSubmission = (formName: string, success: boolean): void => {
  trackEvent({
    category: 'Conversion',
    action: success ? 'Form Submit Success' : 'Form Submit Error',
    label: formName,
    props: {
      form_name: formName,
      success,
    },
  });
};

/**
 * Track form field interactions
 */
export const trackFormFieldFocus = (formName: string, fieldName: string): void => {
  trackEvent({
    category: 'Engagement',
    action: 'Form Field Focus',
    label: `${formName} - ${fieldName}`,
    props: {
      form_name: formName,
      field_name: fieldName,
    },
  });
};

/**
 * Track navigation clicks
 * Requirement: 12.1
 */
export const trackNavigation = (destination: string, source: string = 'navigation'): void => {
  trackEvent({
    category: 'Navigation',
    action: 'Navigate',
    label: destination,
    props: {
      destination,
      source,
    },
  });
};

/**
 * Track scroll depth
 * Requirement: 12.3
 */
export const trackScrollDepth = (depth: number, section?: string): void => {
  // Only track at specific milestones to avoid too many events
  const milestones = [25, 50, 75, 100];
  const milestone = milestones.find(m => depth >= m && depth < m + 5);
  
  if (milestone) {
    trackEvent({
      category: 'Scroll',
      action: 'Scroll Depth',
      label: `${milestone}%`,
      value: milestone,
      props: {
        depth: milestone,
        ...(section && { section }),
      },
    });
  }
};

/**
 * Track section views (when sections come into viewport)
 * Requirement: 12.1
 */
export const trackSectionView = (sectionName: string): void => {
  trackEvent({
    category: 'Engagement',
    action: 'Section View',
    label: sectionName,
    props: {
      section: sectionName,
    },
  });
};

/**
 * Track email link clicks
 */
export const trackEmailClick = (location: string): void => {
  trackEvent({
    category: 'Engagement',
    action: 'Email Click',
    label: 'info@lumaralabs.eu',
    props: {
      location,
    },
  });
};

/**
 * Track external link clicks
 */
export const trackExternalLink = (url: string, label?: string): void => {
  trackEvent({
    category: 'Engagement',
    action: 'External Link Click',
    label: label || url,
    props: {
      url,
    },
  });
};

/**
 * Track errors
 */
export const trackError = (errorType: string, errorMessage: string, context?: string): void => {
  trackEvent({
    category: 'Error',
    action: errorType,
    label: errorMessage,
    props: {
      error_type: errorType,
      error_message: errorMessage,
      ...(context && { context }),
    },
  });
};

/**
 * Track page views (for SPAs)
 * Requirement: 12.1
 */
export const trackPageView = (path: string, title?: string): void => {
  // Plausible automatically tracks page views, but we can manually trigger for SPAs
  if (typeof window.plausible === 'function') {
    window.plausible('pageview', {
      props: {
        path,
        ...(title && { title }),
      },
    });
  }

  // Google Analytics
  if (typeof window.gtag === 'function') {
    window.gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX', {
      page_path: path,
      page_title: title,
    });
  }
};
