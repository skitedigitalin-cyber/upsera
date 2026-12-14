import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL, DEFAULT_IMAGE, ORGANIZATION_SCHEMA, getSeoForPath } from '../data/seoConfig';

function setMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setJsonLd(id, schema) {
  let el = document.head.querySelector(`script[data-seo-schema="${id}"]`);
  if (!schema) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-seo-schema', id);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schema);
}

const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isAdmin = pathname.startsWith('/admin');
    if (isAdmin) {
      document.title = 'Admin | Upsera Academy';
      setMetaTag('name', 'robots', 'noindex, nofollow');
      setCanonicalLink(`${SITE_URL}/admin`);
      setJsonLd('org', null);
      setJsonLd('course', null);
      return;
    }

    const seo = getSeoForPath(pathname);
    document.title = seo.title;

    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'robots', 'index, follow');
    setCanonicalLink(seo.canonical);

    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', 'Upsera Academy');
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', seo.canonical);
    setMetaTag('property', 'og:image', seo.image || DEFAULT_IMAGE);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', seo.image || DEFAULT_IMAGE);

    setJsonLd('org', ORGANIZATION_SCHEMA);
    setJsonLd(
      'course',
      seo.courseName
        ? {
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: seo.courseName,
            description: seo.description,
            url: seo.canonical,
            provider: {
              '@type': 'EducationalOrganization',
              name: 'Upsera Academy',
              sameAs: SITE_URL
            }
          }
        : null
    );
  }, [pathname]);

  return null;
};

export default SeoManager;
