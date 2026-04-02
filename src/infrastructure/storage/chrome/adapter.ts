import type {StoragePort} from '@/domain/_shared/ports/storage'

export class StorageChromeAdapter implements StoragePort {
  private readonly storageArea: chrome.storage.StorageArea

  constructor(area: 'local' | 'sync' = 'local') {
    this.storageArea = chrome.storage[area]
  }

  async get<T>(key: string): Promise<T | null> {
    const result = await this.storageArea.get(key)
    return (result[key] as T) ?? null
  }

  async set<T>(key: string, value: T): Promise<void> {
    await this.storageArea.set({[key]: value})
  }

  async remove(key: string): Promise<void> {
    await this.storageArea.remove(key)
  }

  async clear(): Promise<void> {
    await this.storageArea.clear()
  }
}