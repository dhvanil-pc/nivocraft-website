import { LegalPage } from '@/components/sections/LegalPage';
import { TERMS_AND_CONDITIONS } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(TERMS_AND_CONDITIONS);

export default function TermsPage() {
  return <LegalPage content={TERMS_AND_CONDITIONS} />;
}
