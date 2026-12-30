import Link from 'next/link';

import { Section, type SectionTone } from '@/components/ui/Section';
import { type CompareContent } from '@/types/sections';

import styles from './CompareTable.module.css';

/** Services side by side. On phones each row becomes a block with labeled answers. */
export function CompareTable({ content, tone }: { content: CompareContent; tone?: SectionTone }) {
  return (
    <Section id="compare" intro={content} tone={tone}>
      {/* Explicit roles keep the table a table for screen readers when phones restyle it. */}
      <table className={styles.table} role="table">
        <caption className="visually-hidden">{content.caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" />
            {content.columns.map((column) => (
              <th key={column.label} scope="col" role="columnheader">
                {column.href ? <Link href={column.href}>{column.label}</Link> : column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {content.rows.map((row) => (
            <tr key={row.label} role="row">
              <th scope="row" role="rowheader">
                {row.label}
              </th>
              {row.cells.map((cell, index) => (
                <td key={index} role="cell" data-label={content.columns[index]?.label}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
