import { LegalPage } from '@/components/sections/LegalPage';
import { COOKIE_POLICY } from '@/content/legal';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata(COOKIE_POLICY);

export default function CookiePolicyPage() {
  return <LegalPage content={COOKIE_POLICY} />;
}
