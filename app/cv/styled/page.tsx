import Image from 'next/image';

import PrintButton from './PrintButton';
import PaginatedResume from './PaginatedResume';
import styles from './resume.module.css';

import type { Metadata } from 'next';

import fullCV from '@/data/cv-full.json';
import { profile } from '@/data/portfolio';

const headings = ['PROFESSIONAL SUMMARY', 'WORK EXPERIENCE', 'PROJECT EXPERIENCE & AI ENGINEERING R&D', 'TECHNICAL SKILLS', 'EDUCATION, ORGANIZATIONS & CERTIFICATIONS'];

function getSection(heading: string) {
  const start = fullCV.findIndex(paragraph => paragraph.text === heading);
  const next = fullCV.findIndex((paragraph, index) => index > start && headings.includes(paragraph.text));
  return fullCV.slice(start + 1, next === -1 ? undefined : next);
}

function sectionBlocks(heading: string) {
  return [{ node: <h2>{heading}</h2>, keepWithNext: true }, ...getSection(heading).map((paragraph) => {
      const isEntry = !paragraph.bullet && /(?:January|February|March|April|May|June|July|August|September|October|November|December|2026)/.test(paragraph.text) && heading !== 'TECHNICAL SKILLS';
      if (isEntry) {
        const separated = paragraph.text.replace(/(?<=[a-zA-Z)])(?=(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}|2026$)/g, ' · ');
        return { node: <h3 className={styles.entryTitle}>{separated}</h3>, keepWithNext: true };
      }
      if (paragraph.bullet) { return { node: <p className={styles.fullBullet}>{paragraph.text}</p> }; }
      return { node: <p>{paragraph.text}</p> };
    })];
}

export const metadata: Metadata = {
  title: 'Farid Satria — Styled CV 2026',
  description: 'Print-ready curriculum vitae of Farid Satria, Senior Full-Stack, Back-End & AI-Native Software Engineer.',
  robots: { index: false, follow: false },
};

function PageHeader({ continued = false, label = 'CURRICULUM VITAE · 2026' }: { continued?: boolean; label?: string }) {
  return (
    <header className={continued ? styles.continuedHeader : styles.header}>
      {!continued && <Image className={styles.portrait} src="/assets/cv/portrait.png" alt="Farid Satria" width={128} height={128} unoptimized />}
      <div><h1>FARID SATRIA</h1><p>{continued ? label : fullCV[1].text}</p></div>
    </header>
  );
}

function Contacts() {
  return <address className={styles.contacts}>
    <a href="tel:+62895358496255">{profile.phone}</a>
    <a href={`mailto:${profile.email}`}>{profile.email}</a>
    <span>{profile.location}</span>
    <a href={profile.url}>www.difast.my.id</a>
  </address>;
}

export default function StyledCV() {
  const left = ['PROFESSIONAL SUMMARY', 'EDUCATION, ORGANIZATIONS & CERTIFICATIONS', 'TECHNICAL SKILLS'].flatMap(sectionBlocks);
  const right = ['WORK EXPERIENCE', 'PROJECT EXPERIENCE & AI ENGINEERING R&D'].flatMap(sectionBlocks);

  return (
    <main className={styles.preview}>
      <nav className={styles.toolbar} aria-label="CV actions">
        <a href="/">← Portfolio</a>
        <span>Styled CV · A4 · 2026</span>
        <PrintButton />
      </nav>
      <PaginatedResume header={<PageHeader />} contacts={<Contacts />} left={left} right={right} />
    </main>
  );
}
