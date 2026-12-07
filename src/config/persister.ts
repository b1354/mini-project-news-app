import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';

export const persister = createSyncStoragePersister({
  storage: window.localStorage,
  key: 'REACT_QUERY_CACHE',
});