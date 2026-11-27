<script setup>
import { usePage, breadcrumb, faqSchema } from '../usePage.js'
import ContactCta from '../components/ContactCta.vue'

const faqs = [
  {
    q: 'Do you take insurance?',
    a: "I'm an out-of-network provider. You pay me directly, and I send a monthly superbill you can submit to your insurance. If your plan has out-of-network mental health benefits, they reimburse you. I'm happy to help with the paperwork.",
  },
  {
    q: 'What should I ask my insurance company?',
    a: 'Ask whether you have out-of-network benefits for outpatient mental health, what your deductible is and how much has been met, what percentage they reimburse, and whether telehealth sessions are covered the same way.',
  },
  {
    q: 'Do you offer a sliding scale?',
    a: 'I keep a limited number of reduced-fee spots. Ask about them during our first call.',
  },
  {
    q: 'Can I do telehealth from anywhere?',
    a: 'You need to be physically located in New York or Montana at the time of each session, because those are the states where I am licensed.',
  },
  {
    q: 'Where do in-person sessions happen?',
    a: 'In Whitefish, Montana. All New York sessions are by telehealth.',
  },
]

usePage({
  title: 'Services + Fees: Individual, Couples + Telehealth Therapy',
  description:
    'Individual therapy, couples therapy and HIPAA-compliant telehealth across New York and Montana, plus clinical supervision. Out-of-network with monthly superbills; reduced-fee spots available.',
  path: '/services-fees',
  jsonLd: [breadcrumb([{ name: 'Services + Fees', path: '/services-fees' }]), faqSchema(faqs)],
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <p class="eyebrow">Services + fees</p>
      <h1>Services and fees</h1>
      <p class="lede">
        Individual and couples therapy, by telehealth across New York and Montana and in person in
        Whitefish.
      </p>
    </div>
  </section>

  <section class="section surface" aria-labelledby="services-heading">
    <div class="container">
      <h2 id="services-heading">Services</h2>
      <div class="cards">
        <div class="card">
          <h3>Individual therapy</h3>
          <p>
            For when you feel stuck, or want to understand yourself better. Anxiety, depression,
            relationship trouble, fears, and that sense of being blocked from the life you want.
          </p>
        </div>
        <div class="card">
          <h3>Couples therapy</h3>
          <p>
            For couples at any stage: dating, engaged, newly married, questioning, or in the thick
            of parenthood.
          </p>
        </div>
        <div class="card">
          <h3>Telehealth therapy</h3>
          <p>
            HIPAA-compliant video sessions for anyone located in New York State or Montana. In-person
            sessions are available in Whitefish, MT.
          </p>
        </div>
        <div class="card">
          <h3>Supervision for therapists</h3>
          <p>
            For clinicians who want to look at how their own history, including trauma, shows up in
            their clinical work.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="fees-heading">
    <div class="container narrow">
      <h2 id="fees-heading">Fees and insurance</h2>
      <p>
        I'm an out-of-network provider. You pay at the time of service, and each month I send an
        invoice (a superbill) that you submit to your insurance company. If you have out-of-network
        benefits, they reimburse you directly. I'll help you through the process if it's new to you.
      </p>
      <p>
        I hold some reduced-fee spots. Ask about them when we first talk.
      </p>

      <h2>Common questions</h2>
      <details v-for="f in faqs" :key="f.q">
        <summary>{{ f.q }}</summary>
        <p>{{ f.a }}</p>
      </details>
    </div>
  </section>

  <ContactCta />
</template>
