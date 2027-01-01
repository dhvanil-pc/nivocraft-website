import Image from 'next/image';

import { Ledger } from '@/components/patterns/Ledger';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TextLink } from '@/components/ui/TextLink';
import { type HomeFounderContent, type HomeWhyContent } from '@/types/pages/home';

import styles from './WhyAndFounder.module.css';

export interface WhyAndFounderProps {
  why: HomeWhyContent;
  founder: HomeFounderContent;
}

/** What working together is like, beside the person doing the work. */
export function WhyAndFounder({ why, founder }: WhyAndFounderProps) {
  return (
    <Section labelledBy="why-title" className={styles.section}>
      <SectionHeading id="why-title" headline={why.headline} className={styles.heading} />
      <div className={styles.layout}>
        <Ledger
          titleAs="h3"
          rows={why.items.map((item) => ({ title: item.title, detail: item.description }))}
          className={styles.ledger}
        />
        <div className={styles.founder}>
          <Image
            src={founder.photo.src}
            alt={founder.photo.alt}
            width={founder.photo.width}
            height={founder.photo.height}
            sizes="(min-width: 1024px) 400px, (min-width: 480px) 400px, 90vw"
            className={styles.photo}
          />
          <h3 className={styles.name}>{founder.name}</h3>
          <p className={`mono ${styles.role}`}>{founder.role}</p>
          {founder.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
          <TextLink href={founder.link.href}>{founder.link.label}</TextLink>
        </div>
      </div>
    </Section>
  );
}
