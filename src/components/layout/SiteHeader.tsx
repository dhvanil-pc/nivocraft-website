import { Icon } from '@/components/ui/Icon';
import { NAVIGATION } from '@/content/navigation';

import { HeaderBar, type HeaderItem } from './HeaderBar';

/** Site header. Icons render here, on the server; HeaderBar holds the interactive part. */
export function SiteHeader() {
  const items: HeaderItem[] = NAVIGATION.items.map((item) =>
    'columns' in item
      ? {
          ...item,
          columns: item.columns.map((column) => ({
            ...column,
            links: column.links.map(({ icon, ...link }) => ({
              ...link,
              icon: <Icon name={icon} size={20} />,
            })),
          })),
        }
      : item,
  );

  return <HeaderBar items={items} cta={NAVIGATION.cta} shortCta={NAVIGATION.shortCta} />;
}
