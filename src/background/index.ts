import {MessageBus} from '../core/messaging/MessageBus';
import {MessageType} from '../core/messaging/messages';
import {StorageService} from '../core/storage/StorageService';
import {NotificationService} from '../core/notification/NotificationService';
import {NavigationService} from '../core/navigation/NavigationService';
import type {Job} from '../features/job-extractor/types';

const storage = new StorageService();
const notification = new NotificationService();
const navigation = new NavigationService();

MessageBus.onMessage(MessageType.START_EXTRACTION, async (payload, sender) => {
  const tabId = sender.tab?.id;
  if (!tabId) return;

  await storage.clear();
  await navigation.ensureJobsSearch(tabId, payload.searchUrl);
});

MessageBus.onMessage(MessageType.JOB_EXTRACTED, async (payload: {job: Job}) => {
  await storage.appendJob(payload.job);
  const jobs = await storage.getJobs();
  await notification.updateBadge(jobs.length);
});

MessageBus.onMessage(MessageType.EXTRACTION_FINISHED, async () => {
  const jobs = await storage.getJobs();
  await notification.updateBadge(jobs.length);
  await notification.playDone();
});

MessageBus.onMessage(MessageType.NEXT_PAGE, async (_payload, sender) => {
  const tabId = sender.tab?.id;
  if (!tabId) return;
  await navigation.waitForLoad(tabId);
  MessageBus.sendToTab(tabId, MessageType.START_STEP, {});
});

chrome.tabs.onRemoved.addListener(() => {
  notification.clearBadge();
});
