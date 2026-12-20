'use client';

import { useEffect, useRef, useState } from 'react';

import styles from './resume.module.css';

import type { ReactNode } from 'react';


type Block = { node: ReactNode; keepWithNext?: boolean };
type Page = { left: number[]; right: number[] };

export default function PaginatedResume({ header, contacts, left, right }: {
  header: ReactNode; contacts: ReactNode; left: Block[]; right: Block[];
}) {
  const measureRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Page[]>([]);

  useEffect(() => {
    let cancelled = false;
    const measure = async () => {
      await document.fonts.ready;
      const root = measureRef.current;
      if (!root || cancelled) { return; }
      await Promise.all(Array.from(root.querySelectorAll('img')).map(image => image.decode().catch(() => undefined)));
      if (cancelled) { return; }
      const sheet = root.querySelector<HTMLElement>('[data-sheet]')!;
      const intro = root.querySelector<HTMLElement>('[data-intro]')!;
      const footer = root.querySelector<HTMLElement>('[data-footer]')!;
      const available = sheet.clientHeight - intro.offsetHeight - footer.offsetHeight - 32;
      const heights = (side: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-side="${side}"] > div`)).map(node => node.getBoundingClientRect().height);
      const lh = heights('left');
      const rh = heights('right');
      const result: Page[] = [];
      let li = 0; let ri = 0;
      const fill = (blocks: Block[], sizes: number[], start: number, budget: number) => {
        const indexes: number[] = [];
        let used = 0;
        for (let i = start; i < blocks.length; i++) {
          const needed = sizes[i] + (blocks[i].keepWithNext ? (sizes[i + 1] ?? 0) : 0);
          if (indexes.length && used + needed > budget) { break; }
          indexes.push(i); used += sizes[i];
        }
        return indexes;
      };
      while (li < left.length || ri < right.length) {
        // Only the first sheet includes the photo/name header.
        const budget = available + (result.length ? intro.offsetHeight : 0);
        const l = fill(left, lh, li, budget);
        const r = fill(right, rh, ri, budget);
        result.push({ left: l, right: r });
        li += l.length; ri += r.length;
      }
      setPages(result);
    };
    void measure();
    return () => { cancelled = true; };
  }, [left, right]);

  const renderBlocks = (blocks: Block[], indexes: number[]) => indexes.map(index => (
    blocks[index] ? <div className={styles.flowBlock} key={index}>{blocks[index].node}</div> : null
  ));

  return <>
    <div className={styles.measurement} ref={measureRef} aria-hidden="true">
      <div className={styles.measureSheet} data-sheet>
        <div data-intro>{header}{contacts}</div>
        <div className={styles.columns}>
          <div className={styles.sidebar} data-side="left">{renderBlocks(left, left.map((_, i) => i))}</div>
          <div className={styles.content} data-side="right">{renderBlocks(right, right.map((_, i) => i))}</div>
        </div>
        <div className={styles.pageFooter} data-footer>Farid Satria · www.difast.my.id</div>
      </div>
    </div>
    {pages.map((page, index) => <article className={styles.sheet} key={index} aria-label={`CV page ${index + 1}`}>
      {index === 0 && <div>{header}{contacts}</div>}
      <div className={styles.columns}>
        <aside className={styles.sidebar}>{renderBlocks(left, page.left)}</aside>
        <section className={styles.content}>{renderBlocks(right, page.right)}</section>
      </div>
      <footer className={styles.pageFooter}><span>Farid Satria · www.difast.my.id</span><span>{index + 1} / {pages.length}</span></footer>
    </article>)}
  </>;
}
