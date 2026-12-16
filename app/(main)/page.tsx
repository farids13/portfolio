import HomePortfolio from './_components/HomePortfolio';

import type { Metadata } from 'next';

import { profile } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: profile.summary,
  alternates: { canonical: profile.url },
  openGraph: {
    type: 'website',
    url: profile.url,
    siteName: 'Farid Satria Portfolio',
    title: `${profile.name} | ${profile.title}`,
    description: profile.summary,
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    images: [{ url: '/images/hero.webp', alt: profile.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} | ${profile.title}`,
    description: profile.summary,
    images: ['/images/hero.webp'],
  },
};

export default function Home() {
  return <HomePortfolio />;
}
