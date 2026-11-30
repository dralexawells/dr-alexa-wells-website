<script setup>
import { usePage } from '../usePage.js'
import ContactCta from '../components/ContactCta.vue'

usePage({
  title: 'Dr. Alexa Wells, PsyD | Therapist in New York City + Whitefish, MT',
  description:
    'Licensed psychologist offering individual and couples therapy for burnout, infertility, postpartum, parenting stress, perimenopause and life transitions. Telehealth across New York; in person in Whitefish, MT.',
  path: '/',
})
</script>

<template>
  <section class="section hero">
    <div class="container hero-grid">
      <div>
        <p class="eyebrow">Alexa Wells, PsyD · Licensed Psychologist</p>
        <h1>Therapy for individuals, couples, and families</h1>
        <p class="subhead">In New York and the Flathead Valley, Montana</p>
        <p class="lede">
          People rarely call a therapist when life is going to plan. Usually something has
          shifted:
        </p>
        <ul class="lede hero-list">
          <li>Pouring everything into your kids and losing yourself somewhere around naptime</li>
          <li>Another round of IVF</li>
          <li>A relationship that's quietly slipped into the back seat</li>
          <li>A birthday that arrives with the question <em>is this really it?</em></li>
        </ul>
        <div class="actions">
          <RouterLink class="btn" to="/contact">Set up a phone call</RouterLink>
          <RouterLink class="btn btn-outline" to="/focus-areas">What I help with</RouterLink>
        </div>
      </div>
      <img
        class="hero-photo"
        src="/images/glacier-lake-900.jpg"
        srcset="/images/glacier-lake-500.jpg 500w, /images/glacier-lake-900.jpg 900w"
        sizes="(max-width: 52rem) 100vw, 26rem"
        width="900"
        height="900"
        alt=""
        fetchpriority="high"
      />
    </div>
  </section>

  <section class="section surface" aria-labelledby="who-heading">
    <div class="container">
      <h2 id="who-heading">Who I work with</h2>
      <p>
        Mostly adults, and the couples they're in, during seasons that don't fit neatly into a
        category. You might be holding a lot together for other people and
        running low yourself.
      </p>
      <div class="cards cards-3">
        <div class="card">
          <h3>Major life transitions</h3>
          <p>A move, a career change, a relationship ending, or a young adult stuck between who they were and who's next.</p>
          <RouterLink to="/focus-areas#transitions">More on life transitions</RouterLink>
        </div>
        <div class="card">
          <h3>Burnout and mental overload</h3>
          <p>When the to-do list never ends and rest stopped working a while ago.</p>
          <RouterLink to="/focus-areas#burnout">More on burnout and transitions</RouterLink>
        </div>
        <div class="card">
          <h3>Pregnancy, postpartum and parenting</h3>
          <p>Perinatal anxiety and depression, a hard birth, a toddler who finds every button you have, or a teenager you can't seem to reach.</p>
          <RouterLink to="/focus-areas#perinatal">More on pregnancy, postpartum and parenting</RouterLink>
        </div>
        <div class="card">
          <h3>Infertility and fertility treatment</h3>
          <p>Waiting, testing, hoping, and the grief that's hard to explain to people who haven't been there.</p>
          <RouterLink to="/focus-areas#infertility">More on infertility therapy</RouterLink>
        </div>
        <div class="card">
          <h3>Perimenopause</h3>
          <p>Mood, sleep and identity shifting at once, often while you're caring for kids and parents.</p>
          <RouterLink to="/focus-areas#perimenopause">More on perimenopause</RouterLink>
        </div>
        <div class="card">
          <h3>Couples under strain</h3>
          <p>Distance, the same fight on repeat, or a partnership bent out of shape by fertility, kids or work.</p>
          <RouterLink to="/focus-areas#couples">More on couples therapy</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="approach-heading">
    <div class="container hero-grid">
      <div>
        <h2 id="approach-heading">How I work</h2>
        <hr class="rule" />
        <p>
          I offer a compassionate, safe space where difficult emotions can be explored, understood
          and managed with care. My approach is integrative and tailored to you. A psychodynamic
          frame helps us understand where your patterns come from. Acceptance and Commitment Therapy
          (ACT) and solution-focused, strengths-based approaches offer practical skills you can apply
          between sessions.
        </p>
        <p>
          Sessions with me are a conversation. I ask questions, tell you what I'm noticing, and push
          back when it helps. I'll tell you when what you're feeling makes sense, and when it's far
          more common than you think. And definitely expect some humor along the way.
        </p>
        <p>
          I'm a safe and affirming therapist for LGBTQ+ and gender-nonconforming clients.
        </p>
        <p><RouterLink to="/about">Read more about my background</RouterLink></p>
      </div>
      <img
        class="hero-photo photo-coast"
        src="/images/coastline-800.jpg"
        srcset="/images/coastline-800.jpg 800w, /images/coastline-1333.jpg 1333w"
        sizes="(max-width: 52rem) 100vw, 26rem"
        width="1333"
        height="2000"
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  </section>

  <section class="section surface" aria-labelledby="where-heading">
    <div class="container">
      <h2 id="where-heading">Where I see clients</h2>
      <div class="cards">
        <div class="card">
          <h3>New York</h3>
          <p>
            Secure telehealth for anyone located in New York State, including Manhattan, Brooklyn,
            Queens, the Bronx, Staten Island, Long Island and Westchester.
          </p>
          <RouterLink to="/therapist-new-york-city">Therapy in New York City</RouterLink>
        </div>
        <div class="card">
          <h3>Montana</h3>
          <p>
            In person in Whitefish, and telehealth anywhere in Montana. Easy to reach from
            Kalispell, Columbia Falls and Bigfork.
          </p>
          <RouterLink to="/therapist-whitefish-flathead-valley">Therapy in the Flathead Valley</RouterLink>
        </div>
        <div class="card">
          <h3>Fees and insurance</h3>
          <p>
            I'm an out-of-network provider. I send a monthly superbill you can submit for
            reimbursement, and I keep some reduced-fee spots open.
          </p>
          <RouterLink to="/services-fees">Services and fees</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <ContactCta />
</template>

<style scoped>
.hero-grid {
  display: grid;
  gap: 2.5rem;
  align-items: center;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
}

.hero-list {
  padding-left: 1.25rem;
  margin: -0.5rem 0 1.75rem;
}

.hero-list li {
  margin-bottom: 0.35rem;
}

.subhead {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--color-primary);
  margin: -0.25rem 0 1.25rem;
}

.hero-photo {
  border-radius: 12px;
  border: 1px solid var(--color-border);
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.photo-coast {
  object-position: center 55%;
}

@media (max-width: 52rem) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-photo {
    max-width: none;
  }
}
</style>
