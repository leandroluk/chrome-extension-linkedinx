import type {StoragePort} from '@/domain/_shared/ports/storage'
import {Singleton} from '@/infrastructure/_shared'

@Singleton('StorageChromeAdapter')
export class StorageChromeAdapter implements StoragePort {
  private readonly area: chrome.storage.StorageArea

  constructor(area: 'local' | 'sync' = 'local') {
    this.area = chrome.storage[area]
  }

  async get<T>(key: string): Promise<T | null> {
    const result = await this.area.get(key)
    return (result[key] as T) ?? null
  }

  async set<T>(key: string, value: T): Promise<void> {
    await this.area.set({[key]: value})
  }

  async remove(key: string): Promise<void> {
    await this.area.remove(key)
  }

  async clear(): Promise<void> {
    await this.area.clear()
  }
}