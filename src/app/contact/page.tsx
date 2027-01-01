import { Check, Mail } from 'lucide-react';

import { PageFrame } from '@/components/layout/PageFrame';
import { ContactForm } from '@/components/pages/ContactForm';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/Button';
import { BUSINESS } from '@/config/business';
import { ROUTES } from '@/config/routes';
import { CONTACT } from '@/content/contact';
import { DISCOVERY_CTA } from '@/content/cta';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

export const metadata = createMetadata({ ...CONTACT.seo, path: ROUTES.contact });

export default function ContactPage() {
  const { hero, form, booking, next } = CONTACT;
  return (
    <PageFrame endsOn="light">
      <PageHero content={hero} breadcrumbs={[{ name: 'Contact Us', path: ROUTES.contact }]}>
        <div className={styles.jump}>
          <Button href="#book" variant="outline" className={styles.jumpButton}>
            Or book a 20-minute call
          </Button>
        </div>
      </PageHero>
      <div className={styles.section}>
        <div className={styles.grid}>
          <section aria-labelledby="form-title" className={styles.formCard}>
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
          <div className={styles.side}>
            <section id="book" className={styles.booking} aria-labelledby="booking-title">
              <h2 id="booking-title" className={styles.title}>
                {booking.title}
              </h2>
              <p className={styles.bookingText}>{booking.description}</p>
              <ul className={styles.points}>
                {booking.points.map((point) => (
                  <li key={point}>
                    <Check aria-hidden="true" width={18} height={18} strokeWidth={2.25} />
                    {point}
                  </li>
                ))}
              </ul>
              <Button href={DISCOVERY_CTA.href} tone="dark" arrow>
                {DISCOVERY_CTA.label}
              </Button>
            </section>
            <section aria-labelledby="email-title">
              <h2 id="email-title" className={styles.small}>
                Email
              </h2>
              <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
                <Mail aria-hidden="true" width={20} height={20} strokeWidth={1.75} />
                {BUSINESS.email}
              </a>
            </section>
            <section aria-labelledby="next-title">
              <h2 id="next-title" className={styles.small}>
                {next.title}
              </h2>
              <ol className={styles.next}>
                {next.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
