import { LegalDocument } from '@/components/site/LegalDocument';
import { PRIVACY_POLICY } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(PRIVACY_POLICY);

export default function PrivacyPolicyPage() {
  return <LegalDocument content={PRIVACY_POLICY} />;
}
