// components/HoverCarousel.tsx
'use client';
import clsx from 'clsx';
import Image from 'next/image';
import React, { useState, useRef } from 'react';

import { projects as items } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

export default function HoverCarousel() {
  const { locale } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  const startDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) {return;}
    setIsDragging(true);
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    setStartX(pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const dragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !containerRef.current) {return;}
    e.preventDefault();
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    const x = pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const endDrag = () => {
    setIsDragging(false);
  };

  return (
    <div 
      ref={containerRef}
      className="flex overflow-x-auto rounded-2xl gap-4 w-full mt-10 pb-4 select-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        WebkitOverflowScrolling: 'touch',
        scrollbarGutter: 'stable',
        paddingBottom: 0
      }}
      onMouseDown={startDrag}
      onMouseMove={dragMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchStart={startDrag}
      onTouchMove={dragMove}
      onTouchEnd={endDrag}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className={clsx(
            'relative flex-shrink-0 max-h-full h-[420px] sm:h-[520px] overflow-hidden transition-all duration-300 rounded-2xl cursor-pointer',
            hoveredIndex === index
              ? 'w-[85%] sm:w-[60%]'
              : hoveredIndex === 0
                ? 'w-[100px]'
                : 'w-[25%] brightness-75'
          )}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(0)}
        >
          {item.image ? <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-all duration-300"
          /> : <div className="absolute inset-0 bg-gradient-to-br from-[#151d33] via-[#243953] to-[#0a1022] flex items-center justify-center p-4"><span className={clsx('text-lime-200/60 font-mono text-xl sm:text-3xl whitespace-nowrap transition-opacity', hoveredIndex === index ? 'opacity-100' : 'opacity-0')}>{item.id === 'ai-engineering' ? 'AI / MCP' : 'K8S / GitOps'}</span></div>}
          <div className="absolute inset-0 flex items-end">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            
            {/* Text container */}
            <div className={clsx('relative p-4 sm:p-6 w-full min-w-0 transition-opacity duration-200', hoveredIndex === index ? 'opacity-100' : 'opacity-0')} aria-hidden={hoveredIndex !== index}>
              <h2 title={item.title} className="text-white text-xl sm:text-2xl font-bold leading-snug break-words line-clamp-2 drop-shadow-lg">
                {item.shortTitle}
              </h2>
              <p className="text-gray-200 text-xs sm:text-sm mt-3">{item.period[locale]}</p>
              <p className="text-lime-200 text-xs sm:text-sm leading-relaxed mt-2 line-clamp-3 break-words">{item.attribution[locale]}</p>
              <div className="w-12 h-1 bg-lime-400 mt-2 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
