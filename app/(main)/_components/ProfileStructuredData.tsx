import { profile, skillCategories } from '@/data/portfolio';

export default function ProfileStructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: profile.url,
    name: `${profile.name} — Portfolio`,
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      description: profile.summary,
      url: profile.url,
      email: profile.email,
      telephone: profile.phone,
      address: { '@type': 'PostalAddress', addressLocality: 'South Jakarta', addressCountry: 'ID' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'State University of Surabaya (UNESA)' },
      knowsAbout: skillCategories.flatMap(category => category.skills),
      sameAs: ['https://github.com/farids13', 'https://www.linkedin.com/in/farid-satria-508975a6'],
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
