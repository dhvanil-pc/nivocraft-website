import { PageFrame } from '@/components/layout/PageFrame';
import { EngagementList } from '@/components/pages/ai-consulting/EngagementList';
import { FitColumns } from '@/components/pages/ai-consulting/FitColumns';
import { ReviewRun } from '@/components/pages/ai-consulting/ReviewRun';
import { SampleReview } from '@/components/pages/ai-consulting/SampleReview';
import { PageIntro } from '@/components/sections/PageIntro';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import { AI_CONSULTING as PAGE } from '@/content/services/ai-consulting';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.service('ai-consulting');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'ai-consulting' });

/** AI Consulting: the written document up top, then the four engagements that lead to it. */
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
        artifact={<SampleReview content={PAGE.sample} />}
        align="start"
      >
        <Button href={primaryCta.href} arrow>
          {primaryCta.label}
        </Button>
        <TextLink href={secondaryCta.href}>{secondaryCta.label}</TextLink>
      </PageIntro>
      <EngagementList content={PAGE.engagements} />
      <ReviewRun content={PAGE.process} />
      <FitColumns content={PAGE.fit} build={PAGE.build} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
