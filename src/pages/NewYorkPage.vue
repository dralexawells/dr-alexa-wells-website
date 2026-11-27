<script setup>
import { usePage, breadcrumb, faqSchema } from '../usePage.js'
import { site } from '../site.js'
import ContactCta from '../components/ContactCta.vue'

const faqs = [
  {
    q: 'Do you have an office in New York City?',
    a: 'No. All New York sessions are by secure video, so you can meet from home, work or anywhere in New York State.',
  },
  {
    q: 'Which parts of New York do you serve?',
    a: 'All of New York State, including Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island, Westchester and the Hudson Valley.',
  },
  {
    q: 'Are you licensed in New York?',
    a: 'Yes. Dr. Alexa Wells is a licensed psychologist in New York and in Montana.',
  },
]

usePage({
  title: 'Therapist in New York City | Telehealth Psychologist for NY',
  description:
    'Licensed NY psychologist offering online individual and couples therapy across New York City and New York State. Burnout, infertility, postpartum, parenting, perimenopause and life transitions.',
  path: '/therapist-new-york-city',
  jsonLd: [
    breadcrumb([{ name: 'Therapy in New York City', path: '/therapist-new-york-city' }]),
    faqSchema(faqs),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Telehealth therapy in New York',
      serviceType: 'Psychotherapy',
      provider: { '@id': `${site.url}/#practice` },
      areaServed: [
        { '@type': 'City', name: 'New York City' },
        { '@type': 'State', name: 'New York' },
      ],
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${site.url}/contact`, availableLanguage: 'English' },
    },
  ],
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <p class="eyebrow">New York</p>
      <h1>A therapist for New York City, by telehealth</h1>
      <p class="lede">
        I'm a licensed New York psychologist. I see individuals and couples over secure video
        anywhere in the state, from the Upper West Side to Park Slope to Long Island.
      </p>
      <p>
        I studied at NYU and John Jay, so I know what a New York schedule does to a person, and why
        a crosstown trip for a 50-minute session often doesn't happen. Telehealth fixes that part.
      </p>
    </div>
  </section>

  <section class="section surface" aria-labelledby="ny-help-heading">
    <div class="container narrow">
      <h2 id="ny-help-heading">What New York clients come to me for</h2>
      <ul>
        <li>Burnout from demanding careers, and the mental overload of running a household on top of it</li>
        <li>Infertility and IVF, including the stress of treatment at busy NYC clinics</li>
        <li>Pregnancy, postpartum depression and anxiety, and birth trauma</li>
        <li>Parenting stress, from newborns through the school years</li>
        <li>Couples who feel disconnected, or who keep having the same fight</li>
        <li>Perimenopause, and the mood and identity changes that come with it</li>
        <li>Big transitions: a move, a job change, a relationship ending, turning 40</li>
      </ul>
      <p>
        <RouterLink to="/focus-areas">More about my focus areas</RouterLink>
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="ny-faq-heading">
    <div class="container narrow">
      <h2 id="ny-faq-heading">Questions from New York clients</h2>
      <details v-for="f in faqs" :key="f.q">
        <summary>{{ f.q }}</summary>
        <p>{{ f.a }}</p>
      </details>
      <p class="fees-note">
        I'm out-of-network and provide monthly superbills.
        <RouterLink to="/services-fees">See fees and insurance</RouterLink>.
      </p>
    </div>
  </section>

  <ContactCta heading="Book a call from anywhere in New York" />
</template>

<style scoped>
.fees-note {
  margin-top: 1.5rem;
}
</style>
