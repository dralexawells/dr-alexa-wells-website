import { site } from './site.js'

// Site-wide structured data: the practice and the psychologist.
// Search engines and AI assistants use this to answer "who is a therapist near me".

const areaServed = [
  { '@type': 'State', name: 'New York' },
  { '@type': 'City', name: 'New York City' },
  { '@type': 'State', name: 'Montana' },
  { '@type': 'AdministrativeArea', name: 'Flathead Valley, Montana' },
  { '@type': 'City', name: 'Whitefish, Montana' },
  { '@type': 'City', name: 'Kalispell, Montana' },
  { '@type': 'City', name: 'Columbia Falls, Montana' },
  { '@type': 'City', name: 'Bigfork, Montana' },
]

const knowsAbout = [
  'Burnout',
  'Life transitions',
  'Couples therapy',
  'Relationship problems',
  'Infertility counseling',
  'IVF and fertility treatment stress',
  'Perinatal mental health',
  'Postpartum depression',
  'Postpartum anxiety',
  'Perinatal mood and anxiety disorders',
  'Birth trauma',
  'Parenting stress',
  'Perimenopause',
  'Anxiety',
  'Depression',
  'Psychodynamic psychotherapy',
  'Acceptance and Commitment Therapy',
  'Forensic psychological evaluation',
]

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#alexa-wells`,
  name: 'Alexa Wells',
  honorificPrefix: 'Dr.',
  honorificSuffix: 'PsyD',
  jobTitle: site.jobTitle,
  url: `${site.url}/about`,
  image: site.url + site.image,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  worksFor: { '@id': `${site.url}/#practice` },
  knowsAbout,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Florida Institute of Technology' },
    { '@type': 'CollegeOrUniversity', name: 'John Jay College of Criminal Justice' },
    { '@type': 'CollegeOrUniversity', name: 'New York University' },
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Doctor of Psychology (PsyD), Clinical Psychology',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: 'Licensed Psychologist, State of New York',
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: 'Licensed Psychologist, State of Montana',
    },
  ],
}

export const practiceSchema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'ProfessionalService'],
  '@id': `${site.url}/#practice`,
  name: site.name,
  alternateName: ['Dr. Alexa Wells', 'Alexa Wells PsyD', 'Alexa Wells Psychologist'],
  description:
    'Licensed psychologist offering individual and couples therapy by telehealth across New York, including New York City, and in person in Whitefish, Montana, serving the Flathead Valley.',
  url: site.url,
  image: site.url + site.image,
  telephone: site.phone,
  email: site.email,
  founder: { '@id': `${site.url}/#alexa-wells` },
  employee: { '@id': `${site.url}/#alexa-wells` },
  medicalSpecialty: 'Psychiatric',
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.office.locality,
    addressRegion: site.office.region,
    addressCountry: site.office.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.office.lat, longitude: site.office.lng },
  areaServed,
  knowsAbout,
  availableService: [
    { '@type': 'MedicalTherapy', name: 'Individual therapy' },
    { '@type': 'MedicalTherapy', name: 'Couples therapy' },
    { '@type': 'MedicalTherapy', name: 'Telehealth therapy' },
    { '@type': 'MedicalTherapy', name: 'Infertility and perinatal therapy' },
    { '@type': 'MedicalTherapy', name: 'Clinical supervision for therapists' },
  ],
  paymentAccepted: 'Out-of-network; monthly superbill provided for insurance reimbursement',
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { '@id': `${site.url}/#practice` },
  inLanguage: 'en-US',
}
