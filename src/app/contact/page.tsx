import { ContactForm } from '@/components/pages/ContactForm';
import { ArrowLink, BookCall } from '@/components/site/Button';
import { PageIntro, TickList } from '@/components/site/blocks';
import { SiteFrame } from '@/components/site/SiteFrame';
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
    <SiteFrame>
      <PageIntro
        crumbs={[{ name: 'Contact', path: ROUTES.contact }]}
        label={hero.label}
        title={hero.title}
        lede={<p>{hero.description}</p>}
        actions={<ArrowLink href="#book">Or book a 20-minute call</ArrowLink>}
      />
      <div className="band">
        <div className={`wrap ${styles.grid}`}>
          <section aria-labelledby="form-title" className={styles.formCol}>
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
          <aside className={styles.side} aria-label="Other ways to reach us">
            <section id="book" className={styles.booking} aria-labelledby="booking-title">
              <h2 id="booking-title" className={styles.title}>
                {booking.title}
              </h2>
              <p>{booking.description}</p>
              <TickList items={booking.points} />
              <BookCall note={false} />
            </section>
            <section aria-labelledby="email-title" className={styles.block}>
              <h2 id="email-title" className="label">
                Email
              </h2>
              <a href={`mailto:${BUSINESS.email}`} className={styles.email}>
                {BUSINESS.email}
              </a>
            </section>
            <section aria-labelledby="next-title" className={styles.block}>
              <h2 id="next-title" className="label">
                {next.title}
              </h2>
              <ol className={styles.next}>
                {next.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>
          </aside>
        </div>
      </div>
    </SiteFrame>
  );
}
