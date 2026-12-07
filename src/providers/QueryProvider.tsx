import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { queryClient } from '@/config/query-client';
import type { ReactNode } from 'react';
import { persister } from '@/config/persister';

interface QueryProviderProps {
  children: ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 1000 * 60 * 30,
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}