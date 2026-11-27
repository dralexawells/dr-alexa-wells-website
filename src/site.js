// One place for the practice's details. Change something here and it updates
// every page, the footer, the structured data, the sitemap, and llms.txt.

export const site = {
  url: 'https://dralexawells.com',
  name: 'Alexa Wells, PsyD, PLLC',
  person: 'Dr. Alexa Wells',
  personFull: 'Alexa Wells, PsyD',
  jobTitle: 'Licensed Psychologist',
  phone: '+1-516-776-0086',
  phoneDisplay: '(516) 776-0086',
  email: 'dralexawells@gmail.com',
  office: {
    locality: 'Whitefish',
    region: 'MT',
    regionName: 'Montana',
    country: 'US',
    // Approximate center of Whitefish. Not a street address.
    lat: 48.4106,
    lng: -114.3353,
  },
  licensedIn: ['New York', 'Montana'],
  image: '/images/alexa-wells-800.jpg',
}

// Every public page. `path` must match the router. The sitemap is built from this list.
export const pages = [
  { path: '/', priority: '1.0' },
  { path: '/about', priority: '0.9' },
  { path: '/focus-areas', priority: '0.9' },
  { path: '/infertility-perinatal-therapy', priority: '0.9' },
  { path: '/services-fees', priority: '0.8' },
  { path: '/therapist-new-york-city', priority: '0.9' },
  { path: '/therapist-whitefish-flathead-valley', priority: '0.9' },
  { path: '/contact', priority: '0.8' },
]
