<script setup>
import { usePage, breadcrumb, faqSchema } from '../usePage.js'
import { site } from '../site.js'
import ContactCta from '../components/ContactCta.vue'

const faqs = [
  {
    q: 'Do you see clients in person in the Flathead Valley?',
    a: 'Yes. In-person sessions are in Whitefish, Montana. Telehealth is also available anywhere in Montana.',
  },
  {
    q: 'Do you see clients from Kalispell, Columbia Falls or Bigfork?',
    a: 'Yes. Whitefish is a short drive from anywhere in the Flathead Valley, and you can switch to telehealth on weeks when the drive or the weather gets in the way.',
  },
  {
    q: 'Are you licensed in Montana?',
    a: 'Yes. Dr. Alexa Wells is a licensed psychologist in Montana and in New York.',
  },
]

usePage({
  title: 'Therapist in Whitefish + Kalispell, MT | Flathead Valley Psychologist',
  description:
    'Licensed psychologist in Whitefish, Montana offering in-person and telehealth therapy for individuals and couples across the Flathead Valley, including Kalispell, Columbia Falls and Bigfork.',
  path: '/therapist-whitefish-flathead-valley',
  jsonLd: [
    breadcrumb([{ name: 'Therapy in the Flathead Valley', path: '/therapist-whitefish-flathead-valley' }]),
    faqSchema(faqs),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Therapy in Whitefish and the Flathead Valley, Montana',
      serviceType: 'Psychotherapy',
      provider: { '@id': `${site.url}/#practice` },
      areaServed: [
        { '@type': 'City', name: 'Whitefish, Montana' },
        { '@type': 'City', name: 'Kalispell, Montana' },
        { '@type': 'City', name: 'Columbia Falls, Montana' },
        { '@type': 'City', name: 'Bigfork, Montana' },
        { '@type': 'State', name: 'Montana' },
      ],
    },
  ],
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <p class="eyebrow">Montana</p>
      <h1>A therapist in Whitefish, serving the Flathead Valley</h1>
      <p class="lede">
        I see individuals and couples in person in Whitefish and by telehealth anywhere in Montana.
        Whitefish is an easy drive from Kalispell, Columbia Falls, Bigfork, Lakeside and Somers.
      </p>
      <p>
        Life in the valley has its own pressures. Long winters, seasonal work, a small town where
        you might run into your therapist at the grocery store, and family that's either right next
        door or a two-day drive away. Plenty of people here moved for a fresh start and found the
        same problems came along in the car.
      </p>
      <p>
        Psychologists with specialized perinatal and couples training are hard to find in a rural
        area. You shouldn't have to drive to Missoula for it.
      </p>
    </div>
  </section>

  <section class="section surface" aria-labelledby="mt-help-heading">
    <div class="container narrow">
      <h2 id="mt-help-heading">What I help with</h2>
      <ul>
        <li>Burnout and mental overload, especially for parents doing it without much backup</li>
        <li>Infertility, including the stress of traveling out of the valley for treatment</li>
        <li>Pregnancy, postpartum depression and anxiety, and birth trauma</li>
        <li>Parenting stress</li>
        <li>Couples therapy, at any stage of a relationship</li>
        <li>Perimenopause</li>
        <li>Major transitions, including relocating to Montana</li>
      </ul>
      <p>
        <RouterLink to="/focus-areas">More about my focus areas</RouterLink>
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="mt-faq-heading">
    <div class="container narrow">
      <h2 id="mt-faq-heading">Questions from Montana clients</h2>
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

  <ContactCta heading="Book a call from anywhere in Montana" />
</template>

<style scoped>
.fees-note {
  margin-top: 1.5rem;
}
</style>
