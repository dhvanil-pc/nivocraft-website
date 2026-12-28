'use client';

import { type ReactNode, useState } from 'react';

import styles from './CaseStudyList.module.css';

export interface CaseStudyListProps {
  categories: { id: string; name: string }[];
  items: { slug: string; category: string; card: ReactNode }[];
}

/** Project list with a category filter. The filter appears only when it has something to filter. */
export function CaseStudyList({ categories, items }: CaseStudyListProps) {
  const [filter, setFilter] = useState('all');
  const visible = items.filter(({ category }) => filter === 'all' || category === filter);

  return (
    <section className={styles.section} aria-label="Projects">
      <div className={styles.container}>
        {categories.length > 1 && (
          <div className={styles.filter} role="group" aria-label="Filter projects">
            {[{ id: 'all', name: 'All' }, ...categories].map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <p className="visually-hidden" role="status">
          {visible.length === 1 ? '1 project shown' : `${visible.length} projects shown`}
        </p>
        <ul className={styles.list}>
          {visible.map(({ slug, card }) => (
            <li key={slug}>{card}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
