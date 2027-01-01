import { type HomeDemoContent } from '@/types/pages/home';

import { EnquiryDemoPlayer } from './EnquiryDemo.Player';
import base from './Home.module.css';
import styles from './EnquiryDemo.module.css';

/** One after-hours message, step by step, with what the patient and staff see at each point. */
export function EnquiryDemo({ content }: { content: HomeDemoContent }) {
  return (
    <section className={styles.section} aria-labelledby="enquiry-demo-title">
      <div className={base.container}>
        <h2 id="enquiry-demo-title" className={base.title}>
          {content.headline}
        </h2>
        <p className={base.lead}>{content.description}</p>
        <p className={styles.disclosure}>{content.disclosure}</p>
        <EnquiryDemoPlayer content={content} />
      </div>
    </section>
  );
}
