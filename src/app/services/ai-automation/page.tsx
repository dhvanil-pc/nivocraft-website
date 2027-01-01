import { PageFrame } from '@/components/layout/PageFrame';
import { AutomationHero } from '@/components/pages/ai-automation/AutomationHero';
import { HumanLine } from '@/components/pages/ai-automation/HumanLine';
import { OfferingExplorer } from '@/components/pages/ai-automation/OfferingExplorer';
import { Proof } from '@/components/pages/ai-automation/Proof';
import { ToolsLine } from '@/components/pages/ai-automation/ToolsLine';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { JsonLd } from '@/components/shared/JsonLd';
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
          offerings: PAGE.offerings.groups
            .flatMap(({ items }) => items)
            .map(({ id, headline }) => ({
              name: headline,
              path: ROUTES.service('ai-automation', id),
            })),
        })}
      />
      <AutomationHero
        content={PAGE.hero}
        log={PAGE.log}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Automation', path },
        ]}
      />
      <OfferingExplorer content={PAGE.offerings} />
      <HumanLine content={PAGE.humanLine} />
      <Proof content={PAGE.proof} />
      <ToolsLine content={PAGE.tools} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
