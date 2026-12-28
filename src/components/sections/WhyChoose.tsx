import Image from 'next/image';

import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { type WhyContent } from '@/types/sections';

import styles from './WhyChoose.module.css';

/** The founder, in person, with the reasons a client would choose NivoCraft. */
export function WhyChoose({ content }: { content: WhyContent }) {
  const { founder, link } = content;
  return (
    <Section id="why-nivocraft" intro={content} tone="mint">
      <div className={styles.grid}>
        <Reveal className={styles.founder}>
          <Image
            src={founder.photo.src}
            alt={founder.photo.alt}
            width={founder.photo.width}
            height={founder.photo.height}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 280px, 100vw"
            className={styles.photo}
          />
          <div>
            <p className={styles.body}>{content.body}</p>
            <p className={styles.name}>
              <strong>{founder.name}</strong>
              <br />
              {founder.role}
            </p>
            {link && <TextLink href={link.href}>{link.label}</TextLink>}
          </div>
        </Reveal>
        <ul className={styles.items}>
          {content.items.map((item) => (
            <Reveal as="li" key={item.title} className={styles.item}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
