<script setup>
import { usePage, breadcrumb } from '../usePage.js'
import ContactCta from '../components/ContactCta.vue'

usePage({
  title: 'Therapy for Life Transitions, Burnout, Infertility, Postpartum + Parenting',
  description:
    'Therapy for life transitions, burnout, pregnancy and postpartum, parenting from toddlers to teens, infertility and IVF, perimenopause and couples. Licensed psychologist; NY telehealth and Whitefish, MT.',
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
          <li><a href="#transitions">Life transitions and young adults</a></li>
          <li><a href="#burnout">Burnout and mental overload</a></li>
          <li><a href="#perinatal">Pregnancy, postpartum and parenting</a></li>
          <li><a href="#infertility">Infertility and fertility treatment</a></li>
          <li><a href="#perimenopause">Perimenopause</a></li>
          <li><a href="#couples">Couples therapy</a></li>
        </ul>
      </nav>
    </div>
  </section>

  <section id="transitions" class="section surface" aria-labelledby="transitions-heading">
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

  <section id="burnout" class="section" aria-labelledby="burnout-heading">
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

  <section id="perinatal" class="section surface" aria-labelledby="perinatal-heading">
    <div class="container narrow">
      <h2 id="perinatal-heading">Pregnancy, postpartum and parenting</h2>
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
      <h3 id="parenting">Parenting, from toddlers to teens</h3>
      <p>
        I use a respectful parenting approach. Connection comes first, often through curiosity and
        playfulness, followed by clear and supportive boundaries. We'll work on practical ways to
        respond to your kids instead of reacting.
      </p>
      <p>
        With teenagers, the work shifts. The kid who used to tell you everything now answers in one
        word, or the fights have gotten louder and you can't tell how worried to be. We'll focus on
        staying connected while your teen pulls away, and on keeping your own reactions from
        running the relationship.
      </p>
      <p>
        Parenting also stirs up your own childhood and adolescence. A lot of the most useful work
        happens when we look at what your kid's behavior is pressing on in you.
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

  <section id="infertility" class="section" aria-labelledby="infertility-heading">
    <div class="container narrow">
      <h2 id="infertility-heading">Infertility and fertility treatment</h2>
      <p>
        This part of my practice grew out of advanced training and my own experience with
        fertility. I know how lonely it can get, and how hard it is to explain to people who
        haven't been through it.
      </p>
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
