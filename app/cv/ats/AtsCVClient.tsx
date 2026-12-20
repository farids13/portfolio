'use client';

import Link from 'next/link';
import { useEffect } from 'react';

import styles from './ats.module.css';
import PrintButton from '../styled/PrintButton';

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
const SEPARATE_DATE_REGEX = /(?<=[a-zA-Z)])(?=(?:January|February|March|April|May|June|July|August|September|October|November|December|Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember) \d{4}|2026$)/;

export default function AtsCVClient() {
  const { locale, changeLocale } = useI18n();
  const isId = locale === 'id';

  useEffect(() => {
    const langParam = new URLSearchParams(window.location.search).get('lang');
    if (langParam === 'id' || langParam === 'en') {
      changeLocale(langParam);
    }
  }, [changeLocale]);

  const data: CVItem[] = isId ? fullCVId : fullCVEn;
  const headings: readonly string[] = isId ? HEADINGS.id : HEADINGS.en;
  const summaryHeading = headings[0];
  const skillsHeading = headings[3];

  const docxHref = isId ? profile.cvUrlId : profile.cvUrl;
  const docxFilename = isId ? 'CV_Farid_Satria_2026_ID.docx' : 'CV_Farid_Satria_2026.docx';

  let currentHeading = '';

  return (
    <main className={styles.preview} lang={locale}>
      <nav className={styles.toolbar} aria-label={isId ? 'Aksi CV ATS' : 'ATS CV actions'}>
        <Link href="/">{isId ? '← Portofolio' : '← Portfolio'}</Link>
        <span>{isId ? 'CV ATS · Satu Kolom · 2026' : 'ATS Resume · Single-Column · 2026'}</span>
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
          <a href={docxHref} download={docxFilename} className={styles.downloadButton}>
            {isId ? 'Unduh Word (.docx)' : 'Download Word (.docx)'}
          </a>
          <PrintButton label={isId ? 'Cetak / Simpan PDF' : 'Print / Save as PDF'} />
        </div>
      </nav>

      <p className={styles.note}>
        {isId
          ? 'Preview web satu kolom dari dokumen Word (.docx) ATS. Gunakan tombol di atas untuk mengunduh file .docx atau mencetak PDF.'
          : 'Single-column web preview of the ATS Word (.docx) resume. Use the buttons above to download the .docx file or save as PDF.'}
      </p>

      <article className={styles.sheet} aria-label={isId ? 'Preview CV ATS Farid Satria' : 'Farid Satria ATS Resume Preview'}>
        {data.map((item, index) => {
          if (index === 0) {
            return <h1 key={index} className={styles.name}>{item.text}</h1>;
          }
          if (index === 1) {
            return <p key={index} className={styles.roleSubtitle}>{item.text}</p>;
          }
          if (index === 2) {
            return <p key={index} className={styles.contacts}>{item.text}</p>;
          }
          if (!item.bullet && headings.includes(item.text)) {
            currentHeading = item.text;
            return <h2 key={index} className={styles.sectionHeading}>{item.text}</h2>;
          }
          if (!item.bullet && currentHeading === summaryHeading) {
            return <p key={index} className={styles.summary}>{item.text}</p>;
          }
          if (!item.bullet && currentHeading === skillsHeading) {
            const colonIdx = item.text.indexOf(': ');
            if (colonIdx !== -1) {
              return (
                <p key={index} className={styles.skillRow}>
                  <span className={styles.skillLabel}>{item.text.slice(0, colonIdx + 2)}</span>
                  {item.text.slice(colonIdx + 2)}
                </p>
              );
            }
            return <p key={index} className={styles.skillRow}>{item.text}</p>;
          }
          if (!item.bullet && ENTRY_DATE_REGEX.test(item.text)) {
            const [leftRaw, rightRaw = ''] = item.text.split(SEPARATE_DATE_REGEX, 2);
            const left = leftRaw.trim();
            const right = rightRaw.trim();
            const dashIdx = left.indexOf(' — ');

            return (
              <h3 key={index} className={styles.entryHeader}>
                <span>
                  {dashIdx !== -1 ? (
                    <>
                      <span className={styles.entryTitle}>{left.slice(0, dashIdx)}</span>
                      <span className={styles.entrySep}> — </span>
                      <span className={styles.entryOrg}>{left.slice(dashIdx + 3)}</span>
                    </>
                  ) : (
                    <span className={styles.entryTitle}>{left}</span>
                  )}
                </span>
                {right && <span className={styles.entryDate}>{right}</span>}
              </h3>
            );
          }
          if (item.bullet) {
            const colonIdx = item.text.indexOf(': ');
            const hasPrefix = colonIdx !== -1 && colonIdx < 120 && !item.text.startsWith('http');
            return (
              <p key={index} className={styles.bullet}>
                {hasPrefix ? (
                  <>
                    <span className={styles.skillLabel}>{item.text.slice(0, colonIdx + 2)}</span>
                    {item.text.slice(colonIdx + 2)}
                  </>
                ) : (
                  item.text
                )}
              </p>
            );
          }
          return <p key={index} className={styles.entrySummary}>{item.text}</p>;
        })}
      </article>
    </main>
  );
}
