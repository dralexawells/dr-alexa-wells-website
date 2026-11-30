<script setup>
import { usePage, breadcrumb } from '../usePage.js'
import { site } from '../site.js'

usePage({
  title: 'Contact Dr. Alexa Wells | Schedule a Phone Consultation',
  description:
    'Text or email Dr. Alexa Wells to set up a brief consult about individual, couples or family therapy in New York or Montana. (516) 776-0086.',
  path: '/contact',
  jsonLd: [breadcrumb([{ name: 'Contact', path: '/contact' }])],
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <p class="eyebrow">Contact</p>
      <h1>Get in touch</h1>
      <p class="lede">
        Text or email me and we'll find a time for a brief consult.
      </p>

      <dl class="contact-list">
        <div>
          <dt>Text or call</dt>
          <dd><a :href="`tel:${site.phone}`">{{ site.phoneDisplay }}</a></dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd><a :href="`mailto:${site.email}`">{{ site.email }}</a></dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>
            In person in Whitefish, Montana.<br />
            Telehealth across New York State and Montana.
          </dd>
        </div>
      </dl>

      <div class="notice">
        <p>
          Please keep your first message short: your name, the best way to reach you, and whether
          you're looking for individual, couples or family therapy. Email and text aren't fully private, so
          save the details for our call.
        </p>
      </div>
    </div>
  </section>

  <section class="section surface" aria-labelledby="expect-heading">
    <div class="container narrow">
      <h2 id="expect-heading">What to expect</h2>
      <p>
        Fit matters more than almost anything else in therapy. The first call is a chance for both
        of us to get a sense of that. If we decide to work together, the first session is another
        check: do you feel comfortable, and does the way I work make sense to you?
      </p>
      <p>
        If something isn't feeling right, whether it's our first session or our fiftieth, please
        tell me. Your feedback helps me support you better, so you get the care you deserve.
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="crisis-heading">
    <div class="container narrow">
      <h2 id="crisis-heading">If you're in crisis</h2>
      <p>
        I can't respond to emergencies. If you're thinking about hurting yourself or someone else,
        call or text <a href="tel:988">988</a> to reach the Suicide &amp; Crisis Lifeline, call 911,
        or go to your nearest emergency room.
      </p>
    </div>
  </section>
</template>

<style scoped>
.contact-list {
  display: grid;
  gap: 1.25rem;
  margin: 2rem 0;
}

dt {
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

dd {
  margin: 0.2rem 0 0;
  font-size: 1.2rem;
}
</style>
