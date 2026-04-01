import type {NavigatorPort} from '@/domain/_shared/ports/navigator'
import {Singleton} from '@/infrastructure/_shared'

@Singleton('NavigatorChromeAdapter')
export class NavigatorChromeAdapter implements NavigatorPort {
  async openTab(url: string): Promise<number> {
    const tab = await chrome.tabs.create({url, active: true})
    if (!tab.id) throw new Error('Failed to create tab')
    return tab.id
  }

  async closeTab(tabId: number): Promise<void> {
    await chrome.tabs.remove(tabId)
  }

  async sendMessageToTab<T>(tabId: number, message: T): Promise<void> {
    await chrome.tabs.sendMessage(tabId, message)
  }
}