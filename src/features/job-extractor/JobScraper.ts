import {DomUtils} from '../../shared/utils/DomUtils';
import {Logger} from '../../shared/utils/Logger';
import type {Job} from './types';

const SELECTORS = {
  jobCard: '.job-card-container--clickable',
  detailsWrapper: '.jobs-search__job-details--wrapper div[aria-label]',
  description: '.jobs-description-content__text',
  nextPage: 'button[aria-label="Ver página seguinte"]',
  title: '.job-details-jobs-unified-top-card__job-title',
  company: '.job-details-jobs-unified-top-card__company-name',
  location: '.job-details-jobs-unified-top-card__bullet',
  workplace: '.job-details-jobs-unified-top-card__workplace-type',
  postedDate: '.job-details-jobs-unified-top-card__posted-date',
};

export class JobScraper {
  async extractNext(): Promise<Job | null> {
    const cards = document.querySelectorAll<HTMLElement>(SELECTORS.jobCard);

    if (cards.length === 0) {
      Logger.info('[JobScraper] no cards found');
      return null;
    }

    const card = cards[0];
    const detailsEl = document.querySelector<HTMLElement>(SELECTORS.detailsWrapper);

    if (detailsEl) {
      detailsEl.setAttribute('aria-label', '');
      card.scrollIntoView({behavior: 'smooth', block: 'center'});
      card.click();

      try {
        await DomUtils.waitForAttributeChange(SELECTORS.detailsWrapper, 'aria-label');
        await DomUtils.sleep(800);
      } catch {
        Logger.warn('[JobScraper] timeout waiting for detail panel');
      }
    }

    const id =
      new URLSearchParams(window.location.search).get('currentJobId') ??
      crypto.randomUUID();

    const job: Job = {
      id,
      title: DomUtils.text(SELECTORS.title),
      company: DomUtils.text(SELECTORS.company),
      location: DomUtils.text(SELECTORS.location),
      workplaceType: DomUtils.text(SELECTORS.workplace) || undefined,
      description: DomUtils.innerText(SELECTORS.description),
      url: window.location.href,
      postedDate: DomUtils.text(SELECTORS.postedDate) || undefined,
      extractedAt: Date.now(),
    };

    card.closest('li')?.remove();

    Logger.info('[JobScraper] extracted job', job.title);
    return job;
  }
}
