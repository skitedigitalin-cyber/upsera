export const SITE_URL = 'https://upseraacademy.in';
export const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Upsera Academy',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  telephone: '+91-93605-14241',
  email: 'upseraacademy@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '237/9, Pollachi Main Rd, SIDCO Post, Rettiyar Colony',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641021',
    addressCountry: 'IN'
  }
};

export const ROUTE_SEO = {
  '/': {
    title: 'Upsera Academy | Career Training Institute in Coimbatore',
    description:
      'Upsera Academy in Coimbatore offers 30% Theory and 70% Practical training with 2-month real project internships in Digital Marketing, Full Stack, Video Editing, App Development, Personal Branding, UI/UX, and Graphic Design.',
    canonical: `${SITE_URL}/`,
    image: DEFAULT_IMAGE
  },
  '/courses': {
    title: 'Courses in Coimbatore | Upsera Academy',
    description:
      'Explore career courses at Upsera Academy Coimbatore including Digital Marketing, Full Stack Development, Video Editing, App Development, Personal Branding, UI/UX Design, and Graphic Design.',
    canonical: `${SITE_URL}/courses`,
    image: DEFAULT_IMAGE
  },
  '/course': {
    title: 'Courses in Coimbatore | Upsera Academy',
    description:
      'Explore career courses at Upsera Academy Coimbatore including Digital Marketing, Full Stack Development, Video Editing, App Development, Personal Branding, UI/UX Design, and Graphic Design.',
    canonical: `${SITE_URL}/courses`,
    image: DEFAULT_IMAGE
  },
  '/about': {
    title: 'About Upsera Academy | Coimbatore Training Institute',
    description:
      'Learn about Upsera Academy in Coimbatore, our 30% theory and 70% practical learning model, experienced trainers, and real project internships.',
    canonical: `${SITE_URL}/about`,
    image: DEFAULT_IMAGE
  },
  '/contact': {
    title: 'Contact Upsera Academy | Coimbatore Admissions & Enquiry',
    description:
      'Contact Upsera Academy at SIDCO Post, Pollachi Main Rd, Coimbatore (+91 93605 14241) for syllabus, batch timings, internship details, and admissions.',
    canonical: `${SITE_URL}/contact`,
    image: DEFAULT_IMAGE
  },
  '/digital-marketing-course-in-coimbatore/': {
    title: 'AI Digital Marketing Course in Coimbatore',
    description:
      'Upsera Academy provides AI Digital Marketing Course in Coimbatore, mastering SEO, SMM, SEM, PPC & Email Marketing with hands-on projects.',
    canonical: `${SITE_URL}/digital-marketing-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/digital-marketing.jpg`,
    courseName: 'AI Digital Marketing Course in Coimbatore'
  },
  '/full-stack-course-in-coimbatore/': {
    title: 'Full Stack Course in Coimbatore',
    description:
      'Upsera Academy offers Full Stack Course in Coimbatore with MERN Stack, AI tools, Vibe Coding, hands-on training and real-time projects.',
    canonical: `${SITE_URL}/full-stack-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/full-stack.jpg`,
    courseName: 'Full Stack Course in Coimbatore'
  },
  '/video-editing-course-in-coimbatore/': {
    title: 'Video Editing Course in Coimbatore',
    description:
      'Upsera Academy is the best video editing course in Coimbatore, offering practical training in Premiere Pro, After Effects and AI tools.',
    canonical: `${SITE_URL}/video-editing-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/video-editing.jpg`,
    courseName: 'Video Editing Course in Coimbatore'
  },
  '/personal-branding-strategy-course-in-coimbatore/': {
    title: 'Personal Branding Course in Coimbatore',
    description:
      'Upsera Academy offers a Personal Branding Strategy Course in Coimbatore to build your identity, boost visibility, and grow your career.',
    canonical: `${SITE_URL}/personal-branding-strategy-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/personal-branding.jpg`,
    courseName: 'Personal Branding Strategy Course in Coimbatore'
  },
  '/app-development-course-in-coimbatore/': {
    title: 'App Development Course in Coimbatore',
    description:
      'Join Upsera Academy for an app development course in Coimbatore. Learn coding, app design, and AI skills through practical training.',
    canonical: `${SITE_URL}/app-development-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/app-development.jpg`,
    courseName: 'App Development Course in Coimbatore'
  },
  '/ui-ux-designer-course-in-coimbatore/': {
    title: 'UI UX Designer Course in Coimbatore',
    description:
      'Upsera Academy offers a UI UX Designer Course in Coimbatore with practical training in Figma, AI tools, projects, and career guidance.',
    canonical: `${SITE_URL}/ui-ux-designer-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/ui-ux.jpg`,
    courseName: 'UI UX Designer Course in Coimbatore'
  },
  '/graphic-design-course-in-coimbatore/': {
    title: 'Graphic Design Course in Coimbatore',
    description:
      'Upsera Academy offers graphic design training in Animation, Photography, Typography, Infographics, Poster Making, and more.',
    canonical: `${SITE_URL}/graphic-design-course-in-coimbatore/`,
    image: `${SITE_URL}/courses/graphic-design.jpg`,
    courseName: 'Graphic Design Course in Coimbatore'
  }
};

export const getSeoForPath = (pathname) => {
  const clean = (pathname || '/').split('?')[0].split('#')[0];
  return ROUTE_SEO[clean] || ROUTE_SEO[`${clean}/`] || ROUTE_SEO['/'];
};

const escapeAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeText = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export const applySeoToHtml = (html, pathname) => {
  const seo = getSeoForPath(pathname);
  const titleText = escapeText(seo.title);
  const descAttr = escapeAttr(seo.description);
  const titleAttr = escapeAttr(seo.title);
  const canonicalAttr = escapeAttr(seo.canonical);
  const imageAttr = escapeAttr(seo.image || DEFAULT_IMAGE);

  let out = html
    .replace(/<meta\s+name="twitter:(?:title|description|image)"[^>]*\/?>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json"\s+data-seo-schema="[^"]*"[^>]*>[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleText}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${descAttr}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${titleAttr}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${descAttr}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalAttr}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${imageAttr}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalAttr}" />`
    );

  const extraHeadTags = [
    `<meta name="twitter:title" content="${titleAttr}" />`,
    `<meta name="twitter:description" content="${descAttr}" />`,
    `<meta name="twitter:image" content="${imageAttr}" />`,
    `<script type="application/ld+json" data-seo-schema="org">${JSON.stringify(ORGANIZATION_SCHEMA)}</script>`
  ];

  if (seo.courseName) {
    extraHeadTags.push(
      `<script type="application/ld+json" data-seo-schema="course">${JSON.stringify({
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
      })}</script>`
    );
  }

  return out.replace('</head>', `    ${extraHeadTags.join('\n    ')}\n  </head>`);
};
