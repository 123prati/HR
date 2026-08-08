import { useState } from 'react';
import policyData from '../data/policies.json';
import styles from './Page.module.css';

export default function Policies() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.pageGrid}>
      <section className={styles.panel}>
        <h2>HR Policies</h2>
        <div className={styles.accordionList}>
          {policyData.policies.map((policy, index) => (
            <div key={policy.title} className={styles.accordionItem}>
              <button
                className={styles.accordionButton}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                {policy.title}
                <span>{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && <div className={styles.accordionPanel}>{policy.body}</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
