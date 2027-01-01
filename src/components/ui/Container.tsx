import { type HTMLAttributes } from 'react';

import { cx } from '@/lib/utils/cx';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'ul' | 'ol' | 'header';
}

/** Centred 76rem column with the page's side padding. */
export function Container({ as = 'div', className, ...rest }: ContainerProps) {
  const Element = as as 'div';
  return <Element className={cx('container', className)} {...rest} />;
}
