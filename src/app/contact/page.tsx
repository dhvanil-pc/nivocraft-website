import { Mail } from 'lucide-react';

import { PageFrame } from '@/components/layout/PageFrame';
import { ContactForm } from '@/components/pages/ContactForm';
import styles from '@/components/pages/contact/Contact.module.css';
import { Ledger } from '@/components/patterns/Ledger';
import { PageIntro } from '@/components/sections/PageIntro';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BUSINESS } from '@/config/business';
import { ROUTES } from '@/config/routes';
import { CONTACT } from '@/content/contact';
import { DISCOVERY_CTA } from '@/content/cta';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({ ...CONTACT.seo, path: ROUTES.contact });

export default function ContactPage() {
  const { hero, form, booking, next } = CONTACT;
  return (
    <PageFrame>
      <PageIntro
        content={hero}
        breadcrumbs={[{ name: 'Contact Us', path: ROUTES.contact }]}
        className={styles.intro}
      />
      <div className={styles.section}>
        <div className={`container ${styles.grid}`}>
          <section aria-labelledby="form-title" className={styles.card}>
            <h2 id="form-title" className={styles.title}>
              {form.title}
            </h2>
            <p className={styles.note}>{form.note}</p>
            <ContactForm
              action={ROUTES.contactApi}
              email={BUSINESS.email}
              services={form.services}
              submitLabel={form.submit}
              booking={DISCOVERY_CTA}
              privacyHref={ROUTES.privacyPolicy}
            />
          </section>
          <section id="book" className={styles.booking} aria-labelledby="booking-title">
            <h2 id="booking-title" className={styles.title}>
              {booking.title}
            </h2>
            <p className={styles.note}>{booking.description}</p>
            <ul className={styles.points}>
              {booking.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Button href={DISCOVERY_CTA.href} variant="secondary" arrow>
              {DISCOVERY_CTA.label}
            </Button>
            <div className={styles.direct}>
              <h3 className={styles.directTitle}>Email</h3>
              <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
                <Mail aria-hidden="true" width={20} height={20} strokeWidth={1.75} />
                {BUSINESS.email}
              </a>
            </div>
          </section>
        </div>
      </div>
      <Section tone="sand" tight labelledBy="next-title">
        <SectionHeading id="next-title" headline={next.title} className={styles.heading} />
        <Ledger
          layout="columns"
          rows={next.items.map((item, index) => ({ meta: `Step ${index + 1}`, title: item }))}
        />
      </Section>
    </PageFrame>
  );
}
