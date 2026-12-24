interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  schema?: Record<string, unknown>[];
}

export function usePageSeo(page: PageSeo) {
  const url = site.url + page.path;
  const image = `${site.url}${page.image ?? '/og.jpg'}`;

  useSeoMeta({
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogUrl: url,
    ogType: 'website',
    ogSiteName: site.name,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: page.imageAlt ?? 'XEETECHCARE, tech news, reviews and everything in between',
    twitterCard: 'summary_large_image',
    twitterSite: '@xeetechcare',
    robots: 'index, follow, max-image-preview:large, max-video-preview:-1, max-snippet:-1',
  });

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/android-chrome-512x512.png`,
      description: site.description,
      email: site.email,
      foundingDate: site.founded,
      founder: { '@id': `${site.url}/team#zaryab` },
      sameAs: socials.map((social) => social.url),
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Brand partnerships',
        email: site.email,
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      publisher: { '@id': `${site.url}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#organization` },
      primaryImageOfPage: image,
    },
    ...(page.schema ?? []),
  ];

  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      },
    ],
  });
}
