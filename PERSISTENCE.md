# Persistence Layer Documentation

## Overview

The questionnaire app includes a flexible persistence layer that automatically saves user progress. The architecture is designed to be abstract and polymorphic, allowing you to easily switch between different storage mechanisms.

## Features

- ✅ **Save on Submit**: Form data is saved when user submits the questionnaire
- ✅ **Auto-restore**: When users return to a questionnaire, their previous answers are restored
- ✅ **Polymorphic Design**: Easy to switch between storage implementations
- ✅ **Smart Population**: Only non-undefined values are restored to form fields
- ✅ **Automatic Cleanup**: Saved data is cleared after successful submission
- ✅ **Unique Keys**: Each questionnaire has its own storage key

## Architecture

### Abstract Interface (`IPersistenceAdapter`)

```typescript
interface IPersistenceAdapter {
  save(key: string, data: Record<string, any>): Promise<void> | void;
  load(key: string): Promise<Record<string, any> | null> | Record<string, any> | null;
  clear(key: string): Promise<void> | void;
  clearAll(): Promise<void> | void;
}
```

### Current Implementations

1. **LocalStorageAdapter** (default) - Persists data across browser sessions
2. **SessionStorageAdapter** - Data cleared when tab is closed

## Usage

### Default Usage (LocalStorage)

The app uses localStorage by default. No configuration needed!

```typescript
// This is already set up in src/lib/persistence/index.ts
const adapter = new LocalStorageAdapter({
  keyPrefix: 'questionnaire_',
  debug: process.env.NODE_ENV === 'development',
});
```

### Switching to SessionStorage

```typescript
import { setPersistenceAdapter } from '@/lib/persistence';
import { SessionStorageAdapter } from '@/lib/persistence/sessionStorageAdapter';

// Switch to session storage (data cleared when tab closes)
setPersistenceAdapter(new SessionStorageAdapter({
  keyPrefix: 'questionnaire_',
  debug: true,
}));
```

### Creating a Custom Adapter

You can create your own persistence adapter for any storage mechanism (API, IndexedDB, etc.):

```typescript
import { IPersistenceAdapter } from '@/lib/persistence/types';

class ApiPersistenceAdapter implements IPersistenceAdapter {
  async save(key: string, data: Record<string, any>): Promise<void> {
    await fetch('/api/questionnaires/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, data }),
    });
  }

  async load(key: string): Promise<Record<string, any> | null> {
    const response = await fetch(`/api/questionnaires/load?key=${key}`);
    if (!response.ok) return null;
    return response.json();
  }

  async clear(key: string): Promise<void> {
    await fetch(`/api/questionnaires/clear?key=${key}`, {
      method: 'DELETE',
    });
  }

  async clearAll(): Promise<void> {
    await fetch('/api/questionnaires/clear-all', {
      method: 'DELETE',
    });
  }
}

// Use it
import { setPersistenceAdapter } from '@/lib/persistence';
setPersistenceAdapter(new ApiPersistenceAdapter());
```

## How It Works

### 1. Loading Saved Data

When a questionnaire page loads:

```typescript
// src/app/questionnaires/[namespace]/[questionnaire]/page.tsx
const savedData = persistenceAdapter.load(storageKey);

if (savedData) {
  // Filter out undefined/null/empty values
  const filteredData = {};
  Object.keys(savedData).forEach(key => {
    if (savedData[key] !== undefined && savedData[key] !== null && savedData[key] !== '') {
      filteredData[key] = savedData[key];
    }
  });
  
  // Populate form with saved data
  reset(filteredData);
}
```

### 2. Saving on Submit

When the user submits the form, data is saved before submission:

```typescript
const onSubmit = async (data: any) => {
  // Save the data before submission
  await Promise.resolve(persistenceAdapter.save(storageKey, data));
  
  // Submit to API...
  
  // Clear after successful submission
  persistenceAdapter.clear(storageKey);
};
```

### 3. Cleanup After Submission

```typescript
const onSubmit = async (data: any) => {
  // ... submit logic ...
  
  // Clear saved data after successful submission
  persistenceAdapter.clear(storageKey);
  
  router.push('/success');
};
```

## Storage Keys

Each questionnaire has a unique storage key based on namespace and questionnaire ID:

```
questionnaire_{namespace}_{questionnaireId}
```

Examples:
- `questionnaire_studies_course-feedback`
- `questionnaire_career_career-goals`
- `questionnaire_personal_wellbeing`

## Data Structure

Saved data in storage includes a timestamp:

```json
{
  "data": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "courseName": "Computer Science",
    "wouldRecommend": true
  },
  "timestamp": 1699999999999
}
```

## Configuration Options

```typescript
interface PersistenceConfig {
  keyPrefix?: string;         // Default: 'questionnaire_'
  autoSaveInterval?: number;  // Not currently used (future feature)
  debug?: boolean;            // Default: false (true in development)
}
```

## Benefits

1. **User Experience**: Users can continue incomplete questionnaires
2. **Flexibility**: Easy to switch storage backends
3. **Testability**: Can inject mock adapters for testing
4. **Performance**: Only saves on submit, no excessive writes
5. **Privacy**: Data stays in user's browser (with localStorage)
6. **Scalability**: Easy to migrate to server-side storage when needed

## Future Enhancements

Possible future improvements:

- **Encryption**: Encrypt sensitive data before storing
- **Compression**: Compress large form data
- **Versioning**: Handle schema changes gracefully
- **Sync**: Sync data across devices via API
- **Expiration**: Auto-delete old saved data
- **Offline Support**: Full offline capability with service workers

