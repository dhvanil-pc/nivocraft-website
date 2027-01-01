'use client';

import { useState } from 'react';

import { cx } from '@/lib/utils/cx';
import { type HomeDemoContent } from '@/types/pages/home';

import base from './Home.module.css';
import styles from './EnquiryDemo.module.css';

/**
 * One after-hours message, step by step. Nothing plays on its own. All steps are in the HTML:
 * without scripts they read as an ordered list (see the `scripting` query in the stylesheet).
 */
export function EnquiryDemo({ content }: { content: HomeDemoContent }) {
  const [active, setActive] = useState(0);

  return (
    <section className={cx(base.section, styles.section)} aria-labelledby="enquiry-demo-title">
      <div className={base.container}>
        <h2 id="enquiry-demo-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <p className={styles.disclosure}>{content.disclosure}</p>
        <div className={styles.demo}>
          <div className={styles.controls} role="group" aria-label={content.stepsLabel}>
            {content.steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                className={styles.control}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              >
                <span className={styles.number}>{index + 1}</span>
                <span className={styles.controlTitle}>{step.title}</span>
              </button>
            ))}
          </div>
          <ol className={styles.panel} aria-live="polite">
            {content.steps.map((step, index) => (
              <li
                key={step.title}
                className={styles.step}
                data-active={index === active || undefined}
              >
                <p className={styles.time}>{step.time}</p>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.description}>{step.description}</p>
                <p className={styles.sample}>{step.sample}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
