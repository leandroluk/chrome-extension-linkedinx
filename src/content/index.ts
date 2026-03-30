import {MessageBus} from '../core/messaging/MessageBus';
import {MessageType} from '../core/messaging/messages';
import {JobScraper} from '../features/job-extractor/JobScraper';
import {JobPaginator} from '../features/job-extractor/JobPaginator';

const scraper = new JobScraper();
const paginator = new JobPaginator();

MessageBus.onMessage(MessageType.START_STEP, async (_payload, _sender, sendResponse) => {
  const job = await scraper.extractNext();

  if (job) {
    await MessageBus.send(MessageType.JOB_EXTRACTED, {job});
    sendResponse({status: 'CONTINUE'});
    return;
  }

  const hasNext = await paginator.goToNextPage();

  if (hasNext) {
    await MessageBus.send(MessageType.NEXT_PAGE, {});
    sendResponse({status: 'NEXT_PAGE'});
    return;
  }

  await MessageBus.send(MessageType.EXTRACTION_FINISHED, {});
  sendResponse({status: 'FINISHED'});
});
