<script setup>
import { usePage, breadcrumb } from '../usePage.js'
import ContactCta from '../components/ContactCta.vue'

usePage({
  title: 'Therapy for Burnout, Couples, Perimenopause + Life Transitions',
  description:
    'Therapy for burnout, mental overload, relationship problems, perimenopause, parenting stress and major life transitions. Individual and couples sessions in NY and Montana.',
  path: '/focus-areas',
  jsonLd: [breadcrumb([{ name: 'Focus Areas', path: '/focus-areas' }])],
})
</script>

<template>
  <section class="section">
    <div class="container narrow">
      <p class="eyebrow">Focus areas</p>
      <h1>Therapy for the in-between seasons</h1>
      <p class="lede">
        Life doesn't move in tidy stages. A lot of people come to me in the gap between one chapter
        and the next, when the old way of coping has stopped working and the new one hasn't shown
        up yet.
      </p>
      <nav aria-label="On this page" class="toc">
        <ul>
          <li><a href="#burnout">Burnout and mental overload</a></li>
          <li><a href="#couples">Couples therapy</a></li>
          <li><a href="#perimenopause">Perimenopause</a></li>
          <li><a href="#transitions">Life transitions and young adults</a></li>
          <li><a href="#parenting-teens">Parenting teenagers</a></li>
          <li><RouterLink to="/infertility-perinatal-therapy">Infertility, perinatal + parenting</RouterLink></li>
        </ul>
      </nav>
    </div>
  </section>

  <section id="burnout" class="section surface" aria-labelledby="burnout-heading">
    <div class="container narrow">
      <h2 id="burnout-heading">Burnout and mental overload</h2>
      <p>
        You're good at handling things. That's part of the problem. Work, kids, aging parents,
        a partner, the household logistics nobody else sees. At some point the competence starts
        to cost more than it gives back, and you notice you're irritable, flat, or lying awake
        running lists.
      </p>
      <p>
        We'll look at what's actually on your plate, and at the older patterns that make it hard
        to put anything down. Some of that is practical. Some of it is about why saying no feels
        dangerous.
      </p>
    </div>
  </section>

  <section id="couples" class="section" aria-labelledby="couples-heading">
    <div class="container narrow">
      <h2 id="couples-heading">Couples therapy</h2>
      <p>
        I see couples at every stage: dating, engaged, newly married, deciding about kids, or deep
        in parenting. Usually something has shifted. You talk less, or fight about the same three
        things, or a fertility process or a new baby has pulled you into separate corners.
      </p>
      <p>
        I'm not there to referee. I want to understand the pattern the two of you get caught in,
        where it comes from for each of you, and what it would take to get out of it. Burnout and
        big life changes show up in couples work all the time, so we'll talk about those too.
      </p>
    </div>
  </section>

  <section id="perimenopause" class="section surface" aria-labelledby="peri-heading">
    <div class="container narrow">
      <h2 id="peri-heading">Perimenopause</h2>
      <p>
        Perimenopause can bring anxiety, low mood, rage, poor sleep and brain fog, sometimes years
        before anyone mentions the word. It often lands at the same time as peak parenting and
        peak career, which makes it easy to blame yourself for all of it.
      </p>
      <p>
        Therapy gives you a place to sort out what's hormonal, what's circumstantial and what's
        been building for longer. I work alongside your medical providers and can help you
        advocate for yourself so you get the care you need.
      </p>
    </div>
  </section>

  <div class="photo-band">
    <img
      src="/images/mountain-valley-1600.jpg"
      srcset="/images/mountain-valley-800.jpg 800w, /images/mountain-valley-1600.jpg 1600w"
      sizes="100vw"
      width="1600"
      height="1067"
      alt=""
      loading="lazy"
      decoding="async"
    />
  </div>

  <section id="transitions" class="section" aria-labelledby="transitions-heading">
    <div class="container narrow">
      <h2 id="transitions-heading">Life transitions and young adults</h2>
      <p>
        Moves, career changes, breakups, a parent's illness, an empty house. Even the transitions
        you chose can knock you sideways. Many of my clients are in their 30s and 40s and asking
        some version of <em>is this really it?</em>
      </p>
      <p>
        I also work with young adults who feel stuck: unsure about a career, a relationship, or
        who they are now that the structure of school is gone.
      </p>
      <p>
        The work here is collaborative and exploratory, with practical skills when you need them.
        The aim is for you to feel steadier and closer to your own values, not the script you were
        handed.
      </p>
    </div>
  </section>

  <section id="parenting-teens" class="section surface" aria-labelledby="teens-heading">
    <div class="container narrow">
      <h2 id="teens-heading">Parenting teenagers</h2>
      <p>
        The kid who used to tell you everything now answers in one word. Or the fights have gotten
        louder, and you can't tell how worried to be. Parenting a teenager can also bring up your
        own adolescence in ways you didn't expect.
      </p>
      <p>
        I work with parents, on their own or as a couple. We'll focus on staying connected while
        your teen pulls away, and on keeping your own reactions from running the relationship.
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="fertility-link-heading">
    <div class="container narrow">
      <h2 id="fertility-link-heading">Infertility, perinatal mental health and parenting</h2>
      <p>
        This is a specialty of mine, from training and from personal experience. It has its own page.
      </p>
      <p>
        <RouterLink to="/infertility-perinatal-therapy">Read about infertility and perinatal therapy</RouterLink>
      </p>
    </div>
  </section>

  <ContactCta heading="Not sure if your situation fits?" />
</template>

<style scoped>
.toc ul {
  padding-left: 1.2rem;
}

section[id] {
  scroll-margin-top: 1rem;
}
</style>
