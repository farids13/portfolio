import StyledCVClient from './StyledCVClient';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farid Satria — Styled CV 2026',
  description: 'Print-ready bilingual curriculum vitae (EN / ID) of Farid Satria, Senior Full-Stack, Back-End & AI-Native Software Engineer.',
  robots: { index: false, follow: false },
};

export default function StyledCV() {
  return <StyledCVClient />;
}
