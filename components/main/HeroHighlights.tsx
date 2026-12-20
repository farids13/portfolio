'use client';

import type { PointerEvent } from 'react';

import styles from './HeroHighlights.module.css';

import { profile } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

// Editorial estimates based on the owner-provided CV, not measured proficiency.
// Backend: enterprise technical leadership; web/mobile: delivered products;
// agentic AI: multi-tool R&D, with less documented production history.
const skills = [
  { name: 'Java / Spring Boot', percent: 90 },
  { name: 'Next.js / TypeScript', percent: 85 },
  { name: 'Flutter / Mobile', percent: 85 },
  { name: 'Agentic AI', percent: 80 },
];

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 10}deg`);
  card.style.setProperty('--tilt-y', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 10}deg`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg');
  event.currentTarget.style.setProperty('--tilt-y', '0deg');
}

export default function HeroHighlights() {
  const { locale } = useI18n();
  const isId = locale === 'id';

  return (
    <aside className={styles.highlights} aria-label={isId ? 'Ringkasan keahlian dan pengalaman' : 'Skills and experience highlights'}>
      <div className={`${styles.card} ${styles.skills}`} onPointerMove={tilt} onPointerLeave={resetTilt}>
        <p className={styles.eyebrow}>{isId ? 'Keahlian utama' : 'Core expertise'}</p>
        {skills.map(skill => (
          <div key={skill.name} className={styles.skill}>
            <div className={styles.skillLabel}><span>{skill.name}</span><span>{skill.percent}%</span></div>
            <div className={styles.track} aria-hidden="true"><span style={{ width: `${skill.percent}%` }} /></div>
          </div>
        ))}
        <p className={styles.note}>{isId ? 'Estimasi berbasis CV · bukan hasil tes' : 'CV-based estimates · not test scores'}</p>
      </div>
      <div className={`${styles.card} ${styles.stats}`} onPointerMove={tilt} onPointerLeave={resetTilt}>
        <p className={styles.eyebrow}>{isId ? 'Pengalaman nyata' : 'Engineering impact'}</p>
        <dl className={styles.metrics}>
          <div><dt>{profile.years}+</dt><dd>{isId ? 'Tahun pengalaman' : 'Years of experience'}</dd></div>
          <div><dt>11+</dt><dd>{isId ? 'Provider LLM · AI Gateway' : 'LLM providers · AI Gateway'}</dd></div>
          <div><dt>35+</dt><dd>Microservices</dd></div>
          <div><dt>1,500+</dt><dd>Backend tests</dd></div>
        </dl>
        <p className={styles.note}>Enterprise · Mobile · AI</p>
      </div>
    </aside>
  );
}
