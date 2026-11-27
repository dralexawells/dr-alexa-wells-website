import { useHead } from '@unhead/vue'
import { site } from './site.js'

// Sets the title, description, canonical URL, social preview tags and any
// page-specific structured data. Call it once at the top of every page.
export function usePage({ title, description, path, jsonLd = [], noindex = false }) {
  const url = site.url + (path === '/' ? '/' : path)
  const fullTitle = path === '/' ? title : `${title} | ${site.personFull}`
  const image = site.url + site.image

  useHead({
    title: fullTitle,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:alt', content: 'Portrait of Dr. Alexa Wells' },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    script: jsonLd.map((data, i) => ({
      key: `ld-page-${i}`,
      type: 'application/ld+json',
      innerHTML: JSON.stringify(data),
    })),
  })
}

export function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: site.url + item.path,
    })),
  }
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
