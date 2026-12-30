import { PageFrame } from '@/components/layout/PageFrame';
import { Deliverable, Engagements, Fit, QuestionCard } from '@/components/pages/ConsultingSections';
import { CompareTable } from '@/components/sections/CompareTable';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { PageHero } from '@/components/sections/PageHero';
import { Problems } from '@/components/sections/Problems';
import { JsonLd } from '@/components/shared/JsonLd';
import { ROUTES } from '@/config/routes';
import { AI_CONSULTING as PAGE } from '@/content/services/ai-consulting';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.service('ai-consulting');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'ai-consulting' });

/** AI Consulting: questions first, then the four offers and the written document they lead to. */
export default function AiConsultingPage() {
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
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Consulting', path },
        ]}
        visual={<QuestionCard content={PAGE.questions} />}
      />
      <Engagements content={PAGE.engagements} />
      <Problems content={PAGE.problems} />
      <Deliverable content={PAGE.deliverable} />
      <HowItWorks content={PAGE.howItWorks} />
      <CompareTable content={PAGE.compare} tone="tint" />
      <Fit content={PAGE.fit} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
