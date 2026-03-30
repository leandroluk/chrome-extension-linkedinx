import {DomUtils} from '../../shared/utils/DomUtils';
import {Logger} from '../../shared/utils/Logger';

const NEXT_PAGE_SELECTORS = [
  'button[aria-label="Ver página seguinte"]',
  'button[aria-label="Go to next page"]',
  'button[aria-label="Ir para a próxima página"]',
];

export class JobPaginator {
  async goToNextPage(): Promise<boolean> {
    for (const selector of NEXT_PAGE_SELECTORS) {
      const btn = document.querySelector<HTMLButtonElement>(selector);
      if (btn && !btn.disabled) {
        btn.click();
        Logger.info('[JobPaginator] navigating to next page');
        await DomUtils.sleep(1500);
        return true;
      }
    }
    Logger.info('[JobPaginator] no next page button found');
    return false;
  }
}
