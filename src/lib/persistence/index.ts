export * from './types';
export * from './localStorageAdapter';

import { LocalStorageAdapter } from './localStorageAdapter';
import { IPersistenceAdapter } from './types';

/**
 * Default persistence adapter instance
 * Can be replaced with a different implementation
 */
let defaultAdapter: IPersistenceAdapter = new LocalStorageAdapter({
  keyPrefix: 'questionnaire_',
  debug: process.env.NODE_ENV === 'development',
});

/**
 * Get the current default persistence adapter
 */
export function getPersistenceAdapter(): IPersistenceAdapter {
  return defaultAdapter;
}

/**
 * Set a custom persistence adapter
 * Useful for testing or switching to a different storage mechanism
 */
export function setPersistenceAdapter(adapter: IPersistenceAdapter): void {
  defaultAdapter = adapter;
}

/**
 * Generate a unique key for a questionnaire
 */
export function getQuestionnaireKey(namespace: string, questionnaireId: string): string {
  return `${namespace}_${questionnaireId}`;
}

