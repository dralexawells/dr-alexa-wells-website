<script setup>
import { site } from '../site.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer theme-dark">
    <div class="container cols">
      <div>
        <h2 class="footer-heading">{{ site.name }}</h2>
        <p>
          Licensed psychologist in New York and Montana. Telehealth across both states. In-person
          sessions in Whitefish, Montana.
        </p>
        <p>
          <a :href="`tel:${site.phone}`">{{ site.phoneDisplay }}</a> (call or text)<br />
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        </p>
      </div>

      <div>
        <h2 class="footer-heading">Where I work</h2>
        <ul>
          <li><RouterLink to="/therapist-new-york-city">Therapy in New York City and New York State</RouterLink></li>
          <li><RouterLink to="/therapist-whitefish-flathead-valley">Therapy in Whitefish and the Flathead Valley</RouterLink></li>
        </ul>
        <h2 class="footer-heading">Specialties</h2>
        <ul>
          <li><RouterLink to="/infertility-perinatal-therapy">Infertility, perinatal + parenting</RouterLink></li>
          <li><RouterLink to="/focus-areas#couples">Couples therapy</RouterLink></li>
          <li><RouterLink to="/focus-areas#burnout">Burnout and life transitions</RouterLink></li>
        </ul>
      </div>

      <div>
        <h2 class="footer-heading">In a crisis</h2>
        <p>
          This practice can't respond to emergencies. Call or text <a href="tel:988">988</a> for the
          Suicide &amp; Crisis Lifeline, or call 911.
        </p>
      </div>
    </div>
    <div class="container legal">
      <p>© {{ year }} {{ site.name }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 0;
  background: var(--color-background);
  color: var(--color-text);
  border-top: 1px solid var(--color-border);
  padding: 3rem 0 1rem;
  font-size: 1rem;
}

.cols {
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
}

.footer-heading {
  font-size: 1.35rem;
  margin: 0 0 0.75rem;
}

.footer-heading:not(:first-child) {
  margin-top: 1.5rem;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 0.6rem;
}

.legal {
  border-top: 1px solid var(--color-border);
  margin-top: 1.5rem;
  padding-top: 1rem;
  color: var(--color-text-muted);
}

.legal p {
  margin: 0;
}
</style>
