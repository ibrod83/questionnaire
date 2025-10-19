import { IPersistenceAdapter, PersistenceConfig } from './types';

/**
 * LocalStorage implementation of the persistence adapter
 * Stores form data in browser's localStorage
 */
export class LocalStorageAdapter implements IPersistenceAdapter {
  private keyPrefix: string;
  private debug: boolean;

  constructor(config: PersistenceConfig = {}) {
    this.keyPrefix = config.keyPrefix || 'questionnaire_';
    this.debug = config.debug || false;
  }

  /**
   * Generate full storage key
   */
  private getFullKey(key: string): string {
    return `${this.keyPrefix}${key}`;
  }

  /**
   * Log debug messages if debug mode is enabled
   */
  private log(message: string, data?: any): void {
    if (this.debug) {
      console.log(`[LocalStorageAdapter] ${message}`, data || '');
    }
  }

  /**
   * Check if localStorage is available
   */
  private isAvailable(): boolean {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      this.log('localStorage is not available', e);
      return false;
    }
  }

  save(key: string, data: Record<string, any>): void {
    if (!this.isAvailable()) {
      this.log('Cannot save - localStorage unavailable');
      return;
    }

    try {
      const fullKey = this.getFullKey(key);
      const serialized = JSON.stringify({
        data,
        timestamp: Date.now(),
      });
      localStorage.setItem(fullKey, serialized);
      this.log(`Saved data for key: ${key}`, data);
    } catch (error) {
      console.error('[LocalStorageAdapter] Error saving data:', error);
    }
  }

  load(key: string): Record<string, any> | null {
    if (!this.isAvailable()) {
      this.log('Cannot load - localStorage unavailable');
      return null;
    }

    try {
      const fullKey = this.getFullKey(key);
      const item = localStorage.getItem(fullKey);
      
      if (!item) {
        this.log(`No data found for key: ${key}`);
        return null;
      }

      const parsed = JSON.parse(item);
      this.log(`Loaded data for key: ${key}`, parsed.data);
      return parsed.data;
    } catch (error) {
      console.error('[LocalStorageAdapter] Error loading data:', error);
      return null;
    }
  }

  clear(key: string): void {
    if (!this.isAvailable()) {
      return;
    }

    try {
      const fullKey = this.getFullKey(key);
      localStorage.removeItem(fullKey);
      this.log(`Cleared data for key: ${key}`);
    } catch (error) {
      console.error('[LocalStorageAdapter] Error clearing data:', error);
    }
  }

  clearAll(): void {
    if (!this.isAvailable()) {
      return;
    }

    try {
      const keys = Object.keys(localStorage);
      const keysToRemove = keys.filter(key => key.startsWith(this.keyPrefix));
      
      keysToRemove.forEach(key => {
        localStorage.removeItem(key);
      });
      
      this.log(`Cleared all data (${keysToRemove.length} items)`);
    } catch (error) {
      console.error('[LocalStorageAdapter] Error clearing all data:', error);
    }
  }
}

