'use client';

import { education, experience, skillCategories } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

export default function CareerSections() {
  const { locale, t } = useI18n();

  return (
    <div className="bg-[#0a1022] text-white">
      <section id="technical-stack" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl sm:text-5xl text-primary font-bold text-center mb-10">{t('technicalStackTitle')}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map(category => (
            <article key={category.title} className="bg-[#151d33] rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-lime-200 mb-4">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map(skill => <li key={skill} className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-sm text-gray-200">{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section id="experience" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl sm:text-5xl text-primary font-bold text-center mb-10">{t('experienceTitle')}</h2>
        <div className="space-y-6">
          {experience.map(job => (
            <article key={`${job.company}-${job.role}`} className="bg-[#151d33] rounded-2xl p-6 sm:p-8 border border-white/10">
              <p className="text-lime-200 text-sm mb-2">{job.period[locale]}</p>
              <h3 className="text-xl sm:text-2xl font-bold">{job.role}</h3>
              <p className="text-gray-300 mt-2">{job.company}</p>
              <ul className="list-disc pl-5 mt-5 space-y-3 text-gray-300 leading-relaxed">
                {job.bullets.map(bullet => <li key={bullet.en}>{bullet[locale]}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section id="education" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl sm:text-5xl text-primary font-bold text-center mb-10">{t('educationTitle')}</h2>
        <article className="bg-[#151d33] rounded-2xl p-6 sm:p-8 border border-white/10">
          <h3 className="text-xl sm:text-2xl font-bold">{education.degree[locale]}</h3>
          <p className="text-gray-300 mt-2">{education.university[locale]}</p>
          <p className="text-lime-200 mt-2">{education.period} · GPA: {education.gpa}</p>
          <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-300">
            {education.achievements.map(item => <li key={item.en}>{item[locale]}</li>)}
          </ul>
        </article>
      </section>
    </div>
  );
}
