'use client';

import { projects } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

export default function FeaturedProjectDetails() {
  const { locale, t } = useI18n();

  return (
    <section aria-label={t('featuredProjectsTitle')} className="bg-[#0a1022] px-6 py-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <article key={project.id} className="rounded-2xl bg-[#151d33] p-6 sm:p-8 border border-white/10">
            <p className="text-lime-200 text-sm mb-3">0{index + 1} · {project.period[locale]}</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">{project.title}</h3>
            <p className="text-primary text-sm mt-3">{project.attribution[locale]}</p>
            <p className="text-gray-300 leading-relaxed mt-4">{project.description[locale]}</p>
            <ul className="flex flex-wrap gap-2 mt-5">
              {project.stack.map(skill => <li key={skill} className="text-xs text-gray-200 border border-white/15 rounded-full px-3 py-1">{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
