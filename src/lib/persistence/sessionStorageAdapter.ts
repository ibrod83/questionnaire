import { IPersistenceAdapter, PersistenceConfig } from './types';

/**
 * SessionStorage implementation of the persistence adapter
 * Stores form data in browser's sessionStorage (cleared when tab is closed)
 * 
 * Example usage:
 * ```typescript
 * import { setPersistenceAdapter } from '@/lib/persistence';
 * import { SessionStorageAdapter } from '@/lib/persistence/sessionStorageAdapter';
 * 
 * setPersistenceAdapter(new SessionStorageAdapter());
 * ```
 */
export class SessionStorageAdapter implements IPersistenceAdapter {
  private keyPrefix: string;
  private debug: boolean;

  constructor(config: PersistenceConfig = {}) {
    this.keyPrefix = config.keyPrefix || 'questionnaire_';
    this.debug = config.debug || false;
  }

  private getFullKey(key: string): string {
    return `${this.keyPrefix}${key}`;
  }

  private log(message: string, data?: any): void {
    if (this.debug) {
      console.log(`[SessionStorageAdapter] ${message}`, data || '');
    }
  }

  private isAvailable(): boolean {
    try {
      const test = '__sessionStorage_test__';
      sessionStorage.setItem(test, test);
      sessionStorage.removeItem(test);
      return true;
    } catch (e) {
      this.log('sessionStorage is not available', e);
      return false;
    }
  }

  save(key: string, data: Record<string, any>): void {
    if (!this.isAvailable()) {
      this.log('Cannot save - sessionStorage unavailable');
      return;
    }

    try {
      const fullKey = this.getFullKey(key);
      const serialized = JSON.stringify({
        data,
        timestamp: Date.now(),
      });
      sessionStorage.setItem(fullKey, serialized);
      this.log(`Saved data for key: ${key}`, data);
    } catch (error) {
      console.error('[SessionStorageAdapter] Error saving data:', error);
    }
  }

  load(key: string): Record<string, any> | null {
    if (!this.isAvailable()) {
      this.log('Cannot load - sessionStorage unavailable');
      return null;
    }

    try {
      const fullKey = this.getFullKey(key);
      const item = sessionStorage.getItem(fullKey);
      
      if (!item) {
        this.log(`No data found for key: ${key}`);
        return null;
      }

      const parsed = JSON.parse(item);
      this.log(`Loaded data for key: ${key}`, parsed.data);
      return parsed.data;
    } catch (error) {
      console.error('[SessionStorageAdapter] Error loading data:', error);
      return null;
    }
  }

  clear(key: string): void {
    if (!this.isAvailable()) {
      return;
    }

    try {
      const fullKey = this.getFullKey(key);
      sessionStorage.removeItem(fullKey);
      this.log(`Cleared data for key: ${key}`);
    } catch (error) {
      console.error('[SessionStorageAdapter] Error clearing data:', error);
    }
  }

  clearAll(): void {
    if (!this.isAvailable()) {
      return;
    }

    try {
      const keys = Object.keys(sessionStorage);
      const keysToRemove = keys.filter(key => key.startsWith(this.keyPrefix));
      
      keysToRemove.forEach(key => {
        sessionStorage.removeItem(key);
      });
      
      this.log(`Cleared all data (${keysToRemove.length} items)`);
    } catch (error) {
      console.error('[SessionStorageAdapter] Error clearing all data:', error);
    }
  }
}

