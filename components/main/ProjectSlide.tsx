'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

import { projects } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

export default function ProjectSlide() {
  const { locale, t } = useI18n();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isActive, setIsActive] = useState(true); // Set true untuk langsung tampil

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === projects.length - 1 ? 0 : prevIndex + 1
    );
  };

  // const prevSlide = () => {
  //   setCurrentIndex((prevIndex) =>
  //     prevIndex === 0 ? projects.length - 1 : prevIndex - 1
  //   );
  // };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isActive) {return;}
    
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(timer);
  }, [isActive]);


  return (
    <div className="relative w-full max-w-6xl mx-auto mt-10">
      <div className="relative w-full h-[420px] sm:h-[500px] bg-black/20 rounded-xl overflow-hidden">
        <div 
          className="flex h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {projects.map((project, index) => (
            <div key={project.id} className="w-full min-w-0 flex-shrink-0 h-full relative">
              <div className="relative w-full h-full">
                {project.image ? <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority={index === currentIndex}
                  sizes="(max-width: 768px) 100vw, 80vw"
                /> : <div className="absolute inset-0 bg-gradient-to-br from-[#151d33] via-[#243953] to-[#0a1022] flex items-center justify-center p-8"><span className="text-lime-200/60 font-mono text-4xl">{project.id === 'ai-engineering' ? 'AI / MCP' : 'K8S / GitOps'}</span></div>}
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent px-5 pb-6 pt-20 sm:px-8 sm:pb-8">
                <h3 title={project.title} className="text-white text-xl sm:text-3xl font-bold leading-snug break-words line-clamp-2 drop-shadow-lg">{project.shortTitle}</h3>
                <p className="text-gray-200 text-xs sm:text-sm mt-3">{project.period[locale]}</p>
                <p className="text-lime-200 text-xs sm:text-sm leading-relaxed mt-2 line-clamp-3 break-words">{project.attribution[locale]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-4 space-x-2">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 rounded-full transition-all ${
              currentIndex === index ? 'bg-lime-400 w-6' : 'bg-gray-600 w-3'
            }`}
            aria-label={`Ke slide ${index + 1}`}
          />
        ))}
      </div>

      <button
        onClick={() => setIsActive(false)}
        className="absolute -top-10 right-0 text-gray-400 hover:text-white text-sm"
      >
        {t('pauseSlideshow')}
      </button>
    </div>
  );
}
