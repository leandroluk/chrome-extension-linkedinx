import type {IFeature} from '../../shared/types/feature.interface';
import {MessageBus} from '../../core/messaging/MessageBus';
import {MessageType} from '../../core/messaging/messages';
import {UrlBuilder} from '../../shared/utils/UrlBuilder';
import type {JobFilters} from './types';

export class JobExtractorFeature implements IFeature {
  readonly id = 'job-extractor';

  async start(filters: JobFilters): Promise<void> {
    const searchUrl = UrlBuilder.buildJobSearchUrl(filters);
    await MessageBus.send(MessageType.START_EXTRACTION, {searchUrl});
  }
}
