import React, {useState} from 'react';
import styles from './FeatureMenu.module.css';
import {JobSearchForm} from '../../features/job-extractor/JobSearchForm/JobSearchForm';

export function FeatureMenu() {
  const [active, setActive] = useState<'job-extractor' | null>(null);

  return (
    <div className={styles.menu}>
      <button
        className={`${styles.item} ${active === 'job-extractor' ? styles.active : ''}`}
        onClick={() => setActive(active === 'job-extractor' ? null : 'job-extractor')}
      >
        <span className={styles.icon}>📋</span>
        <span>Extrair Vagas</span>
      </button>

      {active === 'job-extractor' && (
        <div className={styles.panel}>
          <JobSearchForm />
        </div>
      )}
    </div>
  );
}
