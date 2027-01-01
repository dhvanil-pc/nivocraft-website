import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Checklist } from '@/components/sections/Checklist';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Journey } from '@/components/sections/Journey';
import { Offerings } from '@/components/sections/Offerings';
import { PageHero } from '@/components/sections/PageHero';
import { RelatedPages } from '@/components/sections/RelatedPages';
import { Security } from '@/components/sections/Security';
import { ToolsGrid } from '@/components/sections/ToolsGrid';
import { JsonLd } from '@/components/shared/JsonLd';
import { InboxPreview } from '@/components/visuals/Previews';
import { ROUTES } from '@/config/routes';
import { AI_AUTOMATION as PAGE } from '@/content/services/ai-automation';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const path = ROUTES.service('ai-automation');

export const metadata = createMetadata({ ...PAGE.seo, path, card: 'ai-automation' });

export default function AiAutomationPage() {
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: PAGE.service.name,
          description: PAGE.seo.description,
          path,
          serviceType: PAGE.service.type,
          offerings: PAGE.offerings.items.map(({ id, headline }) => ({
            name: headline,
            path: ROUTES.service('ai-automation', id),
          })),
        })}
      />
      <PageHero
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Automation', path },
        ]}
        tone="navy"
        visual={<InboxPreview />}
      />
      <Offerings service="ai-automation" content={PAGE.offerings} />
      <Journey content={PAGE.journey} />
      <Checklist content={PAGE.included} id="included" tone="white" />
      <ToolsGrid content={PAGE.tools} />
      <CaseStudies content={PAGE.caseStudies} />
      <Security content={PAGE.limits} id="limits" variant="rows" />
      <RelatedPages content={PAGE.related} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
