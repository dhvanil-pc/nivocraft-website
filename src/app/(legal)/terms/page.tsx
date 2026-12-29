import { LegalDocument } from '@/components/site/LegalDocument';
import { TERMS_AND_CONDITIONS } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(TERMS_AND_CONDITIONS);

export default function TermsPage() {
  return <LegalDocument content={TERMS_AND_CONDITIONS} />;
}
