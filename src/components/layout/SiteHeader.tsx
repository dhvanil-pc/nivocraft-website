import { NAVIGATION } from '@/content/navigation';
import { type CtaContent } from '@/types/content';

import { HeaderBar } from './HeaderBar';

/** Site header. Content is read here on the server; HeaderBar holds the interactive part. */
export function SiteHeader({ cta }: { cta: CtaContent }) {
  return <HeaderBar items={NAVIGATION.items} cta={cta} shortCta={NAVIGATION.shortCta} />;
}
