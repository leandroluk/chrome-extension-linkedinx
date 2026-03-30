import React, {useEffect, useState} from 'react';
import styles from './StatusBar.module.css';
import {StorageService} from '../../../core/storage/StorageService';

const storage = new StorageService();

export function StatusBar() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    storage.getJobs().then((jobs) => setCount(jobs.length));

    const interval = setInterval(() => {
      storage.getJobs().then((jobs) => setCount(jobs.length));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.bar}>
      <span className={styles.logo}>LinkedIn<strong>X</strong></span>
      <span className={styles.badge}>{count} vagas</span>
    </div>
  );
}
