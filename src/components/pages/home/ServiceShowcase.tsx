import { Check } from 'lucide-react';
import Image from 'next/image';

import { TextLink } from '@/components/ui/TextLink';
import { ROUTES } from '@/config/routes';
import {
  type HomeProblemsContent,
  type HomeServicesContent,
  type ServiceVisual,
} from '@/types/pages/home';

import { DevicePair } from './DevicePair';
import base from './Home.module.css';
import styles from './ServiceShowcase.module.css';

function Visual({ visual }: { visual: ServiceVisual }) {
  if (visual.kind === 'devices') return <DevicePair pair={visual} />;

  if (visual.kind === 'flow') {
    return (
      <figure className={styles.figure}>
        <div className={styles.panel}>
          <ol className={styles.flow}>
            {visual.steps.map((step) => (
              <li key={step.label} className={styles.node}>
                <Image src={step.icon} alt="" width={24} height={24} />
                <span>{step.label}</span>
              </li>
            ))}
          </ol>
        </div>
        <figcaption className={styles.caption}>{visual.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className={styles.figure}>
      <div className={styles.sheet}>
        <p className={styles.sheetLabel}>{visual.label}</p>
        <p className={styles.sheetTitle}>{visual.title}</p>
        <table className={styles.table} aria-label={visual.title}>
          <tbody>
            {visual.rows.map((row) => (
              <tr key={row.area}>
                <th scope="row">{row.area}</th>
                <td>
                  <span
                    className={styles.verdict}
                    data-start={row.verdict === 'Start here' || undefined}
                  >
                    {row.verdict}
                  </span>
                </td>
                <td className={styles.note}>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className={styles.caption}>{visual.caption}</figcaption>
    </figure>
  );
}

/** The three services, each beside a picture of what it produces. */
export function ServiceShowcase({
  content,
  problems,
}: {
  content: HomeServicesContent;
  problems: HomeProblemsContent;
}) {
  const titles = new Map(problems.items.map((problem) => [problem.id, problem.title]));

  return (
    <section id="services" className={base.section} aria-labelledby="services-title">
      <div className={base.container}>
        <h2 id="services-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <div className={styles.rows}>
          {content.items.map((item, index) => (
            <article key={item.slug} className={styles.row}>
              <div>
                <p className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.summary}>{item.summary}</p>
                <p className={styles.solvesLabel}>{content.solvesLabel}:</p>
                <ul className={styles.solves}>
                  {item.solves
                    .flatMap((id) => titles.get(id) ?? [])
                    .map((title) => (
                      <li key={title}>{title}</li>
                    ))}
                </ul>
                <p className={styles.receiveLabel}>{content.receiveLabel}:</p>
                <ul className={styles.receive}>
                  {item.receive.map((line) => (
                    <li key={line}>
                      <Check aria-hidden="true" width={18} height={18} />
                      {line}
                    </li>
                  ))}
                </ul>
                <TextLink href={ROUTES.service(item.slug)}>{item.linkLabel}</TextLink>
              </div>
              <div className={styles.visual}>
                <Visual visual={item.visual} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
