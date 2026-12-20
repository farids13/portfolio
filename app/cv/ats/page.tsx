import AtsCVClient from './AtsCVClient';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farid Satria — ATS Resume 2026',
  description: 'Single-column ATS-friendly curriculum vitae preview and Word (.docx) download (EN / ID) of Farid Satria.',
  robots: { index: false, follow: false },
};

export default function AtsCVPage() {
  return <AtsCVClient />;
}
