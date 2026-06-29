import { useEffect } from 'react';

interface SeoProps {
  title?: string;
  description?: string;
  type?: string;
  image?: string;
  url?: string;
}

export function useSeo({
  title = 'NexusQR | Premium Free QR Code Generator',
  description = 'Create beautifully customized, high-quality QR codes instantly. 100% free, no sign-up required. Choose from 25+ types and export to PNG, SVG, or PDF.',
  type = 'website',
  image = '/images/hero-bg.jpg', // Default OG image
  url = typeof window !== 'undefined' ? window.location.href : '',
}: SeoProps) {
  useEffect(() => {
    // Basic Meta
    document.title = title;
    
    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('description', description);
    
    // Open Graph
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', type, true);
    setMeta('og:url', url, true);
    setMeta('og:image', image, true);

    // Twitter
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', image);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url.split('?')[0]);

  }, [title, description, type, image, url]);
}
