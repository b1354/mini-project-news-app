import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'

import App from '@/App'
import AppThemeProvider from '@/providers/mui-theme-provider'
import { QueryProvider } from '@/providers/query-provider'
import { store } from '@/store'

import '@/index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryProvider>
        <AppThemeProvider>
          <App />
        </AppThemeProvider>
      </QueryProvider>
    </Provider>
  </StrictMode>,
)
