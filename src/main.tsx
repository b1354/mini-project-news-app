import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'

import App from '@/App'
import { QueryProvider } from '@/providers/QueryProvider'
import { store } from '@/store'

import '@/index.css'
import AppThemeProvider from '@/providers/AppThemeProvider'
import ErrorBoundary from '@/components/error-boundary/ErrorBoundary'

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <Provider store={store}>
      <AppThemeProvider>
        <ErrorBoundary>
          <QueryProvider>
            <App />
          </QueryProvider>
        </ErrorBoundary>
      </AppThemeProvider>
    </Provider>
  </StrictMode>,
)
