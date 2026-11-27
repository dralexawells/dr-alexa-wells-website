<script setup>
import { usePage, breadcrumb } from '../usePage.js'
import ContactCta from '../components/ContactCta.vue'

usePage({
  title: 'About Dr. Alexa Wells, Licensed Psychologist (NY + MT)',
  description:
    'Dr. Alexa Wells is a licensed psychologist in New York and Montana with training in perinatal mental health and psychodynamic psychotherapy. PsyD, Florida Tech; MA, John Jay; BA, NYU.',
  path: '/about',
  jsonLd: [breadcrumb([{ name: 'About', path: '/about' }])],
})
</script>

<template>
  <section class="section">
    <div class="container about-grid">
      <div>
        <p class="eyebrow">About</p>
        <h1>Dr. Alexa Wells</h1>
        <p class="lede">
          I'm a licensed psychologist in New York and Montana. I see individuals and couples by
          telehealth in both states, and in person in Whitefish.
        </p>
        <p>
          I've worked in inpatient and outpatient hospital units, VA hospitals, college counseling
          centers, community mental health clinics and forensic settings. That range taught me
          how differently distress shows up depending on where someone is standing when it hits.
        </p>
        <p>
          My postdoctoral training was at a college counseling center, working with undergraduate
          and graduate students through stress, identity questions, relationships and transitions.
          Today I also supervise clinicians at a nonprofit mental health clinic, which keeps me
          honest about my own work.
        </p>
        <p>
          My interest in infertility and perinatal mental health comes from advanced training and
          from my own life. I know the waiting rooms.
        </p>
      </div>
      <img
        class="portrait"
        src="/images/alexa-wells-800.jpg"
        srcset="/images/alexa-wells-480.jpg 480w, /images/alexa-wells-800.jpg 800w"
        sizes="(max-width: 52rem) 90vw, 24rem"
        width="800"
        height="1200"
        alt="Dr. Alexa Wells, smiling, outdoors"
      />
    </div>
  </section>

  <section class="section surface" aria-labelledby="approach-heading">
    <div class="container narrow">
      <h2 id="approach-heading">My approach</h2>
      <p>
        I'm interested in the why. Symptoms matter, and we'll work on them, but I want to
        understand the person having them and the patterns that keep repeating. My core is
        psychodynamic and relational. I use ACT, solution-focused and strengths-based methods as
        working tools, not as a script.
      </p>
      <p>
        I value collaboration, curiosity and respect. You'll get my honest read, and I'll want
        yours back, including when something in our work isn't landing.
      </p>
      <p>
        My office is a safe, affirming space for LGBTQ+ and gender-nonconforming clients.
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="training-heading">
    <div class="container narrow">
      <h2 id="training-heading">Education and training</h2>
      <ul>
        <li>
          Doctor of Psychology (PsyD) in Clinical Psychology, Florida Institute of Technology, with
          a concentration in integrated behavioral health
        </li>
        <li>Master's degree in Forensic Psychology, John Jay College of Criminal Justice</li>
        <li>Bachelor's degree, New York University</li>
        <li>Advanced training in perinatal mental health</li>
        <li>Advanced training in psychodynamic psychotherapy</li>
        <li>Licensed psychologist in New York and Montana</li>
      </ul>

      <h2>Forensic work</h2>
      <p>
        Alongside therapy, I run a small forensic practice: private psychological evaluations,
        alternative-to-incarceration assessments and consultation. If you're an attorney looking
        for an evaluation, <RouterLink to="/contact">get in touch</RouterLink>.
      </p>
    </div>
  </section>

  <ContactCta />
</template>

<style scoped>
.about-grid {
  display: grid;
  gap: 2.5rem;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: start;
}

.portrait {
  border-radius: 12px;
  border: 1px solid var(--color-border);
}

@media (max-width: 52rem) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .portrait {
    max-width: 20rem;
  }
}
</style>
