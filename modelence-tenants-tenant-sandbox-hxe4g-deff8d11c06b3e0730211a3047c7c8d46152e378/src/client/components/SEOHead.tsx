import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonicalUrl?: string;
  structuredData?: object;
}

const defaultSEO = {
  siteName: 'NexusDigital',
  title: 'NexusDigital | Premier Digital Marketing Agency - SEO, PPC, Social Media',
  description: 'Transform your brand with NexusDigital, a leading digital marketing agency. Expert SEO services, PPC campaigns, social media marketing, content strategy, and web development. Boost your ROI with data-driven strategies. Get a free consultation today!',
  keywords: 'digital marketing agency, SEO services, PPC advertising, social media marketing, content marketing, email marketing, web development, brand strategy, online marketing, search engine optimization, Google Ads, Facebook advertising, Instagram marketing, LinkedIn marketing, conversion rate optimization, marketing automation, lead generation, ecommerce marketing, B2B marketing, local SEO, technical SEO, link building, content strategy, video marketing, influencer marketing',
  ogImage: '/og-image.jpg',
  ogType: 'website',
  twitterCard: 'summary_large_image',
};

export default function SEOHead({
  title = defaultSEO.title,
  description = defaultSEO.description,
  keywords = defaultSEO.keywords,
  ogImage = defaultSEO.ogImage,
  ogType = defaultSEO.ogType,
  twitterCard = defaultSEO.twitterCard,
  canonicalUrl,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta tags
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Basic meta tags
    updateMeta('description', description);
    updateMeta('keywords', keywords);
    updateMeta('author', 'NexusDigital Agency');
    updateMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // Open Graph meta tags
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);
    updateMeta('og:image', ogImage, true);
    updateMeta('og:type', ogType, true);
    updateMeta('og:site_name', defaultSEO.siteName, true);
    updateMeta('og:locale', 'en_US', true);

    // Twitter Card meta tags
    updateMeta('twitter:card', twitterCard);
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', ogImage);
    updateMeta('twitter:site', '@nexusdigital');
    updateMeta('twitter:creator', '@nexusdigital');

    // Additional SEO meta tags
    updateMeta('theme-color', '#6366f1');
    updateMeta('msapplication-TileColor', '#6366f1');
    updateMeta('format-detection', 'telephone=no');

    // Canonical URL
    if (canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    }

    // Structured Data (JSON-LD)
    const defaultStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'NexusDigital',
      description: defaultSEO.description,
      url: canonicalUrl || window.location.origin,
      logo: `${window.location.origin}/logo.png`,
      sameAs: [
        'https://www.facebook.com/nexusdigital',
        'https://twitter.com/nexusdigital',
        'https://www.linkedin.com/company/nexusdigital',
        'https://www.instagram.com/nexusdigital',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-555-123-4567',
        contactType: 'customer service',
        availableLanguage: ['English'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '123 Innovation Drive, Suite 500',
        addressLocality: 'San Francisco',
        addressRegion: 'CA',
        postalCode: '94102',
        addressCountry: 'US',
      },
      areaServed: [
        { '@type': 'Country', name: 'USA' },
        { '@type': 'Country', name: 'UK' },
        { '@type': 'City', name: 'Dubai' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'Pakistan' }
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '127',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'NexusDigital Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Advanced SEO Services',
              description: 'AI-driven search engine optimization to rank #1 globally in USA, UK, Dubai, India, and Pakistan.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Website Design & Development',
              description: 'Premium custom web design and responsive app development for high-converting landing pages.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Digital Marketing Services',
              description: 'Comprehensive digital marketing, PPC, and Social media strategy.',
            },
          },
        ],
      },
    };

    const jsonLd = structuredData || defaultStructuredData;
    let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);

    // Cleanup function
    return () => {
      // Optionally clean up on unmount
    };
  }, [title, description, keywords, ogImage, ogType, twitterCard, canonicalUrl, structuredData]);

  return null;
}
