/**
 * Abstract interface for persistence operations
 * This allows different implementations (localStorage, sessionStorage, API, IndexedDB, etc.)
 */
export interface IPersistenceAdapter {
  /**
   * Save form data for a specific questionnaire
   * @param key - Unique identifier for the questionnaire
   * @param data - Form data to save
   */
  save(key: string, data: Record<string, any>): Promise<void> | void;

  /**
   * Load form data for a specific questionnaire
   * @param key - Unique identifier for the questionnaire
   * @returns Saved form data or null if not found
   */
  load(key: string): Promise<Record<string, any> | null> | Record<string, any> | null;

  /**
   * Clear form data for a specific questionnaire
   * @param key - Unique identifier for the questionnaire
   */
  clear(key: string): Promise<void> | void;

  /**
   * Clear all saved questionnaire data
   */
  clearAll(): Promise<void> | void;
}

/**
 * Configuration options for persistence
 */
export interface PersistenceConfig {
  /**
   * Prefix for storage keys to avoid conflicts
   */
  keyPrefix?: string;

  /**
   * Auto-save interval in milliseconds (0 = disabled)
   */
  autoSaveInterval?: number;

  /**
   * Enable debug logging
   */
  debug?: boolean;
}

