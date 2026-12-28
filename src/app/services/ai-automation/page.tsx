import { PageFrame } from '@/components/layout/PageFrame';
import { CaseStudies } from '@/components/sections/CaseStudyCards';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Journey } from '@/components/sections/Journey';
import { Offerings } from '@/components/sections/Offerings';
import { PageHero } from '@/components/sections/PageHero';
import { Security } from '@/components/sections/Security';
import { ToolsGrid } from '@/components/sections/ToolsGrid';
import { UseCases } from '@/components/sections/UseCases';
import { JsonLd } from '@/components/shared/JsonLd';
import { InboxPreview } from '@/components/visuals/Previews';
import { ROUTES } from '@/config/routes';
import { getService } from '@/content/services';
import { AI_AUTOMATION } from '@/content/services/ai-automation';
import { serviceJsonLd } from '@/lib/seo/json-ld';
import { createMetadata } from '@/lib/seo/metadata';

const service = getService('ai-automation');
const path = ROUTES.service(service.slug);

export const metadata = createMetadata({ ...AI_AUTOMATION.seo, path, card: 'ai-automation' });

export default function AiAutomationPage() {
  return (
    <PageFrame>
      <JsonLd
        data={serviceJsonLd({
          name: 'AI automation services',
          description: service.summary,
          path,
          serviceType: 'AI and business process automation',
          offerings: service.offerings.map(({ id, name }) => ({
            name,
            path: ROUTES.service(service.slug, id),
          })),
        })}
      />
      <PageHero
        content={AI_AUTOMATION.hero}
        breadcrumbs={[
          { name: 'Services', path: ROUTES.services },
          { name: service.name, path },
        ]}
        tone="navy"
        visual={<InboxPreview />}
      />
      <Offerings service={service.slug} content={AI_AUTOMATION.offerings} />
      <Journey content={AI_AUTOMATION.recovery} id="missed-inquiries" tone="mint" />
      <UseCases content={AI_AUTOMATION.useCases} />
      <ToolsGrid content={AI_AUTOMATION.tools} />
      <CaseStudies content={AI_AUTOMATION.caseStudies} />
      <Security content={AI_AUTOMATION.security} />
      <HowItWorks content={AI_AUTOMATION.howItWorks} />
      <Faq content={AI_AUTOMATION.faq} />
      <FinalCta content={AI_AUTOMATION.finalCta} />
    </PageFrame>
  );
}
