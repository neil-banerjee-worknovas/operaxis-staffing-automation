import { useEffect } from 'react';
import { useLocation } from 'wouter';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Track page views on route changes
export function useAnalytics() {
  const [location] = useLocation();

  useEffect(() => {
    // Only track if gtag is available
    if (typeof window !== 'undefined' && window.gtag) {
      // Track page view
      window.gtag('config', 'G-FD2RE0FG16', {
        page_path: location,
      });
    }
  }, [location]);
}

// Manual event tracking function
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}