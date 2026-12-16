import type { Metadata } from 'next';

import { profile } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: profile.summary,
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
