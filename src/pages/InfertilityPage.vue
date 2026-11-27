<script setup>
import { usePage, breadcrumb } from '../usePage.js'
import ContactCta from '../components/ContactCta.vue'

usePage({
  title: 'Infertility, Postpartum + Perinatal Therapy in NY and Montana',
  description:
    'Therapy for infertility, IVF stress, pregnancy, postpartum depression and anxiety, birth trauma and parenting stress. Licensed psychologist with perinatal mental health training. NY telehealth; Whitefish, MT.',
  path: '/infertility-perinatal-therapy',
  jsonLd: [
    breadcrumb([
      { name: 'Focus Areas', path: '/focus-areas' },
      { name: 'Infertility, Perinatal + Parenting', path: '/infertility-perinatal-therapy' },
    ]),
  ],
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <p class="eyebrow">Specialty</p>
      <h1>Infertility, perinatal mental health and parenting</h1>
      <p class="lede">
        This part of my practice grew out of advanced training and out of my own experience with
        fertility. I know how lonely it can get, and how hard it is to explain to people who
        haven't been through it.
      </p>
    </div>
  </section>

  <section id="infertility" class="section surface" aria-labelledby="infertility-heading">
    <div class="container narrow">
      <h2 id="infertility-heading">Infertility and fertility treatment</h2>
      <p>
        Infertility takes over. The calendar, the injections, the two-week waits, the pregnancy
        announcements from friends. It can strain a marriage, your body, your bank account and
        your sense of who you are, often all in the same month.
      </p>
      <p>
        In therapy we make room for the grief and the anger without rushing past them. We also work
        on getting some agency back: clarity about decisions, and trust in yourself when so much is
        out of your hands. I see individuals and couples going through IVF, IUI and other treatment.
      </p>
    </div>
  </section>

  <section id="perinatal" class="section" aria-labelledby="perinatal-heading">
    <div class="container narrow">
      <h2 id="perinatal-heading">Pregnancy and postpartum</h2>
      <p>
        Pregnancy and the first year after birth bring huge change, and not all of it feels the way
        people told you it would. I treat perinatal mood and anxiety disorders (PMADs), including
        postpartum depression, postpartum anxiety and intrusive thoughts, as well as trauma from
        fertility treatment, pregnancy or birth.
      </p>
      <p>
        If you're struggling and wondering whether it's "bad enough" to call, it is. Telehealth
        sessions mean you can do this from home, baby included.
      </p>
    </div>
  </section>

  <section id="parenting" class="section surface" aria-labelledby="parenting-heading">
    <div class="container narrow">
      <h2 id="parenting-heading">Parenting stress</h2>
      <p>
        I use a respectful parenting approach. Connection comes first, often through curiosity and
        playfulness, followed by clear and supportive boundaries. We'll work on practical ways to
        respond to your kids instead of reacting.
      </p>
      <p>
        Parenting also stirs up your own childhood. A lot of the most useful work happens when we
        look at what your kid's behavior is pressing on in you.
      </p>
    </div>
  </section>

  <ContactCta />
</template>

<style scoped>
section[id] {
  scroll-margin-top: 1rem;
}
</style>
