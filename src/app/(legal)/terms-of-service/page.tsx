import { LegalPage } from '@/components/sections/LegalPage';
import { TERMS_OF_SERVICE } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(TERMS_OF_SERVICE);

export default function TermsOfServicePage() {
  return <LegalPage content={TERMS_OF_SERVICE} />;
}
