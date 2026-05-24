import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { I18nProvider } from '@/providers/i18n-provider'
import { QueryProvider } from '@/providers/query-provider'
import { RouterProvider } from '@/providers/router-provider'

import '@/styles/globals.css'
import '@/lib/i18n'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <I18nProvider>
      <QueryProvider>
        <RouterProvider />
      </QueryProvider>
    </I18nProvider>
  </StrictMode>,
)
