import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
  structuredData?: object;
}

export default function SEOHead({
  title = 'AkashTech - Innovative Technology Solutions',
  description = 'AkashTech delivers cutting-edge technology solutions including web development, mobile apps, cloud services, and AI-powered solutions. Transform your business with innovation.',
  keywords = 'technology, software development, web development, mobile apps, cloud services, AI solutions, digital transformation, SEO, business promotion, client acquisition',
  ogImage = 'https://lovable.dev/opengraph-image-p98pqg.png',
  ogType = 'website',
  canonicalUrl,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        if (isProperty) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:type', ogType, true);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);

    // Update canonical URL
    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    // Add structured data
    if (structuredData) {
      let script = document.querySelector('#structured-data') as HTMLScriptElement;
      if (!script) {
        script = document.createElement('script');
        script.id = 'structured-data';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }
  }, [title, description, keywords, ogImage, ogType, canonicalUrl, structuredData]);

  return null;
}

// Organization structured data for AkashTech
export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AkashTech',
  url: 'https://akashtech.com',
  logo: 'https://akashtech.com/logo.png',
  description: 'Innovative technology solutions including web development, mobile apps, cloud services, and AI-powered solutions.',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-XXXXXXXXXX',
    contactType: 'customer service',
    email: 'contact@akashtech.com',
  },
  sameAs: [
    'https://linkedin.com/company/akashtech',
    'https://twitter.com/akashtech',
    'https://github.com/akashtech',
  ],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'INR',
    offerCount: '6',
    offers: [
      {
        '@type': 'Offer',
        name: 'Web Development',
        description: 'Custom websites, web applications, and e-commerce platforms',
      },
      {
        '@type': 'Offer',
        name: 'App Development',
        description: 'Native iOS, Android, and cross-platform mobile applications',
      },
      {
        '@type': 'Offer',
        name: 'SEO Optimization',
        description: 'Advanced search engine optimization strategies',
      },
      {
        '@type': 'Offer',
        name: 'Business Promotion',
        description: 'Comprehensive digital marketing campaigns',
      },
      {
        '@type': 'Offer',
        name: 'Client Acquisition',
        description: 'Strategic lead generation and client finding services',
      },
      {
        '@type': 'Offer',
        name: 'Cloud & DevOps',
        description: 'Cloud infrastructure setup and deployment automation',
      },
    ],
  },
};

// FAQ structured data
export const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What services does AkashTech offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AkashTech offers a comprehensive range of technology services including web development, mobile app development, cloud solutions, AI integration, SEO optimization, and business promotion.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take to build a website or app?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Project timelines vary based on complexity. A simple website can be completed in 2-4 weeks, while more complex applications may take 2-6 months.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide ongoing support after project completion?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we offer comprehensive maintenance and support packages to ensure your solution continues to perform optimally and stays up-to-date with the latest technologies.',
      },
    },
    {
      '@type': 'Question',
      name: 'What technologies do you work with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We work with modern technologies including React, Next.js, TypeScript, Node.js, Python, AWS, Google Cloud, React Native, Flutter, and various AI/ML frameworks.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you help with SEO and digital marketing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely! We provide comprehensive SEO services including on-page optimization, technical SEO, content strategy, and link building. We also offer social media marketing and PPC advertising.',
      },
    },
  ],
};
