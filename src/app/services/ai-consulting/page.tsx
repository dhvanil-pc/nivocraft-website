import { PageFrame } from '@/components/layout/PageFrame';
import { BuildNote } from '@/components/pages/ai-consulting/BuildNote';
import { EngagementList } from '@/components/pages/ai-consulting/EngagementList';
import { FitColumns } from '@/components/pages/ai-consulting/FitColumns';
import { SampleReview } from '@/components/pages/ai-consulting/SampleReview';
import { PageIntro } from '@/components/pages/services/PageIntro';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { AI_CONSULTING as PAGE } from '@/content/services/ai-consulting';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

import styles from './page.module.css';

const path = ROUTES.service('ai-consulting');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'ai-consulting' });

/** AI Consulting: the written document first, then the four engagements that lead to it. */
export default function AiConsultingPage() {
  const { primaryCta, secondaryCta } = PAGE.hero;
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: PAGE.service.name,
          description: PAGE.seo.description,
          path,
          serviceType: PAGE.service.type,
          audience: 'Small and mid-sized U.S. service businesses',
          offerings: PAGE.engagements.items.map(({ id, title }) => ({
            name: title,
            path: ROUTES.service('ai-consulting', id),
          })),
        })}
      />
      <PageIntro
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Consulting', path },
        ]}
        aside={<SampleReview content={PAGE.sample} />}
      >
        <div className={styles.actions}>
          <Button href={primaryCta.href} arrow>
            {primaryCta.label}
          </Button>
          <TextLink href={secondaryCta.href}>{secondaryCta.label}</TextLink>
        </div>
      </PageIntro>
      <EngagementList content={PAGE.engagements} />
      <FitColumns content={PAGE.fit} />
      <BuildNote content={PAGE.build} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
