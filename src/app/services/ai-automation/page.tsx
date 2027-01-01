import { PageFrame } from '@/components/layout/PageFrame';
import { AutomationLog } from '@/components/pages/ai-automation/AutomationLog';
import { CaseStudyProof } from '@/components/pages/ai-automation/CaseStudyProof';
import { HumanLine } from '@/components/pages/ai-automation/HumanLine';
import { OfferingChapters } from '@/components/pages/ai-automation/OfferingChapters';
import { ToolsLine } from '@/components/pages/ai-automation/ToolsLine';
import { WorkflowBand } from '@/components/pages/ai-automation/WorkflowBand';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { PageIntro } from '@/components/sections/PageIntro';
import { JsonLd } from '@/components/shared/JsonLd';
import { Button } from '@/components/ui/Button';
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
      <PageIntro
        content={PAGE.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: 'AI Automation', path },
        ]}
        artifact={<AutomationLog log={PAGE.log} />}
      >
        {PAGE.hero.primaryCta && (
          <Button href={PAGE.hero.primaryCta.href} arrow>
            {PAGE.hero.primaryCta.label}
          </Button>
        )}
      </PageIntro>
      <OfferingChapters content={PAGE.offerings} />
      <WorkflowBand content={PAGE.workflow} />
      <CaseStudyProof content={PAGE.proof} />
      <HumanLine content={PAGE.humanLine} />
      <ToolsLine content={PAGE.tools} />
      <Faq content={PAGE.faq} />
      <FinalCta content={PAGE.finalCta} />
    </PageFrame>
  );
}
