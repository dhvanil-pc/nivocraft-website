import { type ReactNode } from 'react';

import { cx } from '@/lib/utils/cx';

import styles from './Blueprint.module.css';

export interface BlueprintNode {
  /** Mono step or tool name. */
  label: string;
  title?: string;
  detail?: string;
  /** A decorative icon, e.g. `<Icon name="Mail" size={20} />`. */
  icon?: ReactNode;
  /** The one highlighted node. */
  now?: boolean;
}

export interface BlueprintProps {
  /** Visible honesty label, e.g. "Example workflow". Leave out only when nothing is illustrative. */
  label?: string;
  nodes: BlueprintNode[];
  /** `row` runs left to right from 1024px (best up to 6 nodes); `stack` is always vertical. */
  layout?: 'row' | 'stack';
  className?: string;
}

/** A workflow drawn as nodes joined by dashed connectors. */
export function Blueprint({ label, nodes, layout = 'row', className }: BlueprintProps) {
  return (
    <figure className={cx(styles.blueprint, layout === 'row' && styles.row, className)}>
      {label && <figcaption className={cx('mono', styles.caption)}>{label}</figcaption>}
      <ol className={styles.nodes}>
        {nodes.map((node) => (
          <li key={node.label} className={cx(styles.node, node.now && styles.now)}>
            {node.icon}
            <span className={cx('mono', styles.label)}>{node.label}</span>
            {node.title && <span className={styles.title}>{node.title}</span>}
            {node.detail && <span className={styles.detail}>{node.detail}</span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}
