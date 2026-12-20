'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';

import PaginatedResume from './PaginatedResume';
import PrintButton from './PrintButton';
import styles from './resume.module.css';

import fullCVId from '@/data/cv-full.id.json';
import fullCVEn from '@/data/cv-full.json';
import { profile } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

type CVItem = { text: string; bullet: boolean };

const HEADINGS = {
  en: [
    'PROFESSIONAL SUMMARY',
    'WORK EXPERIENCE',
    'PROJECT EXPERIENCE & AI ENGINEERING R&D',
    'TECHNICAL SKILLS',
    'EDUCATION, ORGANIZATIONS & CERTIFICATIONS',
  ],
  id: [
    'RINGKASAN PROFESIONAL',
    'PENGALAMAN KERJA',
    'PENGALAMAN PROYEK & R&D AI ENGINEERING',
    'KEAHLIAN TEKNIS',
    'PENDIDIKAN, ORGANISASI & SERTIFIKASI',
  ],
} as const;

const ENTRY_DATE_REGEX = /(?:January|February|March|April|May|June|July|August|September|October|November|December|Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember|2026)/;
const SEPARATE_DATE_REGEX = /(?<=[a-zA-Z)])(?=(?:January|February|March|April|May|June|July|August|September|October|November|December|Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember) \d{4}|2026$)/g;

function getSection(data: CVItem[], headings: readonly string[], heading: string) {
  const start = data.findIndex(paragraph => paragraph.text === heading);
  if (start === -1) { return []; }
  const next = data.findIndex((paragraph, index) => index > start && headings.includes(paragraph.text));
  return data.slice(start + 1, next === -1 ? undefined : next);
}

function buildSectionBlocks(data: CVItem[], headings: readonly string[], skillsHeading: string, heading: string) {
  return [
    { node: <h2>{heading}</h2>, keepWithNext: true },
    ...getSection(data, headings, heading).map((paragraph, index) => {
      const isEntry = !paragraph.bullet && ENTRY_DATE_REGEX.test(paragraph.text) && heading !== skillsHeading;
      if (isEntry) {
        const separated = paragraph.text.replace(SEPARATE_DATE_REGEX, ' · ');
        const entryClass = index === 0 ? `${styles.entryTitle} ${styles.firstEntryTitle}` : styles.entryTitle;
        return { node: <h3 className={entryClass}>{separated}</h3>, keepWithNext: true };
      }
      if (paragraph.bullet) {
        return { node: <p className={styles.fullBullet}>{paragraph.text}</p> };
      }
      return { node: <p>{paragraph.text}</p> };
    }),
  ];
}

function PageHeader({
  continued = false,
  label = 'CURRICULUM VITAE · 2026',
  roleTitle,
}: {
  continued?: boolean;
  label?: string;
  roleTitle: string;
}) {
  return (
    <header className={continued ? styles.continuedHeader : styles.header}>
      {!continued && (
        <Image
          className={styles.portrait}
          src="/assets/cv/portrait.png"
          alt="Farid Satria"
          width={128}
          height={128}
          loading="eager"
          unoptimized
        />
      )}
      <div>
        <h1>FARID SATRIA</h1>
        <p>{continued ? label : roleTitle}</p>
      </div>
    </header>
  );
}

function Contacts() {
  return (
    <address className={styles.contacts}>
      <a href="tel:+62895358496255">{profile.phone}</a>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <span>{profile.location}</span>
      <a href={profile.url}>www.difast.my.id</a>
    </address>
  );
}

export default function StyledCVClient() {
  const { locale, changeLocale } = useI18n();
  const isId = locale === 'id';

  useEffect(() => {
    const langParam = new URLSearchParams(window.location.search).get('lang');
    if (langParam === 'id' || langParam === 'en') {
      changeLocale(langParam);
    }
  }, [changeLocale]);

  const data = isId ? fullCVId : fullCVEn;
  const headings = isId ? HEADINGS.id : HEADINGS.en;

  const { left, right } = useMemo(() => {
    const leftHeadings = isId
      ? ['RINGKASAN PROFESIONAL', 'PENDIDIKAN, ORGANISASI & SERTIFIKASI', 'KEAHLIAN TEKNIS']
      : ['PROFESSIONAL SUMMARY', 'EDUCATION, ORGANIZATIONS & CERTIFICATIONS', 'TECHNICAL SKILLS'];
    const rightHeadings = isId
      ? ['PENGALAMAN KERJA', 'PENGALAMAN PROYEK & R&D AI ENGINEERING']
      : ['WORK EXPERIENCE', 'PROJECT EXPERIENCE & AI ENGINEERING R&D'];
    const skillsHeading = isId ? 'KEAHLIAN TEKNIS' : 'TECHNICAL SKILLS';

    return {
      left: leftHeadings.flatMap(heading => buildSectionBlocks(data, headings, skillsHeading, heading)),
      right: rightHeadings.flatMap(heading => buildSectionBlocks(data, headings, skillsHeading, heading)),
    };
  }, [data, headings, isId]);

  const roleTitle = data[1]?.text ?? profile.title;
  const pdfHref = isId ? profile.cvPdfUrlId : profile.cvPdfUrl;
  const pdfFilename = isId ? 'CV_Farid_Satria_2026_ID.pdf' : 'CV_Farid_Satria_2026.pdf';

  return (
    <main className={styles.preview} lang={locale}>
      <nav className={styles.toolbar} aria-label={isId ? 'Aksi CV' : 'CV actions'}>
        <Link href="/">{isId ? '← Portofolio' : '← Portfolio'}</Link>
        <span>{isId ? 'CV Profesional · A4 · 2026' : 'Styled CV · A4 · 2026'}</span>
        <div className={styles.toolbarActions}>
          <div className={styles.langSwitch} role="group" aria-label={isId ? 'Pilih bahasa CV' : 'Select CV language'}>
            <button
              type="button"
              onClick={() => changeLocale('id')}
              aria-pressed={isId}
              className={`${styles.langButton} ${isId ? styles.langButtonActive : ''}`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => changeLocale('en')}
              aria-pressed={!isId}
              className={`${styles.langButton} ${!isId ? styles.langButtonActive : ''}`}
            >
              EN
            </button>
          </div>
          <a href={pdfHref} download={pdfFilename} className={styles.downloadButton}>
            {isId ? 'Unduh PDF (ID)' : 'Download PDF (EN)'}
          </a>
          <PrintButton label={isId ? 'Cetak / Simpan PDF' : 'Print / Save as PDF'} />
        </div>
      </nav>
      <PaginatedResume
        header={<PageHeader roleTitle={roleTitle} />}
        contacts={<Contacts />}
        left={left}
        right={right}
      />
    </main>
  );
}
