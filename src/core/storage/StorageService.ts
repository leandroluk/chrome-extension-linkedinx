import {Logger} from '@/shared/utils/Logger'

const logger = Logger.create('StorageService')

export class StorageService {
  private readonly area: chrome.storage.StorageArea

  constructor(area: 'local' | 'sync' = 'local') {
    this.area = chrome.storage[area]
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const result = await this.area.get(key)
      return (result[key] as T) ?? null
    } catch (err) {
      logger.error('Failed to get key', key, err)
      return null
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await this.area.set({[key]: value})
    } catch (err) {
      logger.error('Failed to set key', key, err)
    }
  }

  async remove(key: string): Promise<void> {
    try {
      await this.area.remove(key)
    } catch (err) {
      logger.error('Failed to remove key', key, err)
    }
  }

  async clear(): Promise<void> {
    try {
      await this.area.clear()
    } catch (err) {
      logger.error('Failed to clear storage', err)
    }
  }
}