import { About } from '@/components/sections/About';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Challenges } from '@/components/sections/Challenges';
// Demo section is hidden for now; see the commented render below.
// import { Demo } from '@/components/sections/Demo';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { MidCta } from '@/components/sections/MidCta';
import { Security } from '@/components/sections/Security';
import { Solutions } from '@/components/sections/Solutions';
import { Footer } from '@/components/layout/Footer';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { HOME } from '@/content/home';
import { NAVIGATION } from '@/content/navigation';
import { ROUTES } from '@/config/routes';
import { JsonLd } from '@/components/shared/JsonLd';
import { personJsonLd, serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

export const metadata = createMetadata({
  title: HOME.seo.title,
  description: HOME.seo.description,
  path: ROUTES.home,
  openGraph: HOME.seo.openGraph,
  twitterDescription: HOME.seo.twitterDescription,
});

/** Med spa landing page: composes the approved sections in order. Copy lives in src/content. */
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: 'AI receptionist for med spas',
            description:
              'Custom AI receptionist and messaging automation that answers patient inquiries, books consultations and follows up with leads for U.S. med spas, with staff handoff for clinical questions.',
            path: ROUTES.home,
            serviceType: 'AI receptionist and appointment booking automation',
          }),
          personJsonLd({
            name: HOME.about.founder.name,
            jobTitle: HOME.about.founder.role,
          }),
        ]}
      />
      <SiteHeader items={NAVIGATION.primary} cta={NAVIGATION.cta} />
      <main id="main" className={styles.main}>
        <Hero content={HOME.hero} />
        <Challenges content={HOME.challenges} />
        <Solutions content={HOME.solutions} />
        {/* Demo section hidden for now. <Demo content={HOME.demo} /> */}
        <BeforeAfter content={HOME.beforeAfter} />
        <Security content={HOME.security} />
        <MidCta content={HOME.midCta} />
        <HowItWorks content={HOME.howItWorks} />
        <About content={HOME.about} />
        <Faq content={HOME.faq} />
        <FinalCta content={HOME.finalCta} />
      </main>
      <Footer />
    </>
  );
}
