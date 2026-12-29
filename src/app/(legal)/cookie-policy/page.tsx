import { LegalDocument } from '@/components/site/LegalDocument';
import { COOKIE_POLICY } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(COOKIE_POLICY);

export default function CookiePolicyPage() {
  return <LegalDocument content={COOKIE_POLICY} />;
}
