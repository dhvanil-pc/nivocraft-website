import { LegalPage } from '@/components/sections/LegalPage';
import { PRIVACY_POLICY } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(PRIVACY_POLICY);

export default function PrivacyPolicyPage() {
  return <LegalPage content={PRIVACY_POLICY} />;
}
