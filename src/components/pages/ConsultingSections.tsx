import { Check, MessageCircle, Minus } from 'lucide-react';

import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { cx } from '@/lib/utils/cx';
import {
  type ConsultingPageContent,
  type DeliverableContent,
  type EngagementsContent,
  type FitContent,
} from '@/types/sections';

import styles from './ConsultingSections.module.css';

/** Beside the page title: the questions owners bring to a consulting call. */
export function QuestionCard({ content }: { content: ConsultingPageContent['questions'] }) {
  return (
    <div className={styles.questions}>
      <h2 className={styles.questionsTitle}>{content.title}</h2>
      <ul className={styles.questionList}>
        {content.items.map((question) => (
          <li key={question}>
            <MessageCircle aria-hidden="true" width={20} height={20} strokeWidth={1.75} />
            {question}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The ways to hire us for advice. The suggested start leads on its own dark panel. */
export function Engagements({ content }: { content: EngagementsContent }) {
  return (
    <Section id="engagements" intro={content}>
      <div className={styles.engagements}>
        {content.items.map((item) => (
          <Reveal key={item.id} className={styles.engagement} id={item.id}>
            <span className={styles.icon}>
              <Icon name={item.icon} size={26} />
            </span>
            <div>
              <p className={styles.meta}>{item.meta}</p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** The written review a client receives, drawn as a page on the dark background. */
export function Deliverable({ content }: { content: DeliverableContent }) {
  const { title, sections, note } = content.outline;
  return (
    <Section id="deliverable" intro={content} tone="navy" layout="split">
      <figure className={styles.document}>
        <div className={styles.sheet}>
          <h3 className={styles.sheetTitle}>{title}</h3>
          <ol className={styles.sheetList}>
            {sections.map((section) => (
              <li key={section.heading}>
                <h4>{section.heading}</h4>
                <p>{section.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <figcaption className={styles.note}>{note}</figcaption>
      </figure>
    </Section>
  );
}

/** Who consulting suits and who should go elsewhere, as two cards. */
export function Fit({ content }: { content: FitContent }) {
  return (
    <Section id="fit" intro={content}>
      <div className={styles.fit}>
        {[
          { ...content.fit, good: true },
          { ...content.notFit, good: false },
        ].map(({ title, items, good }) => (
          <div key={title} className={cx(styles.fitCard, good && styles.good)}>
            <h3 className={styles.title}>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  {good ? (
                    <Check aria-hidden="true" width={18} height={18} strokeWidth={2.5} />
                  ) : (
                    <Minus aria-hidden="true" width={18} height={18} strokeWidth={2.5} />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
