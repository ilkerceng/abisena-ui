import { RouterProvider as TanStackRouterProvider } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { router } from '@/router'

interface RouterProviderProps {
  children?: ReactNode
}

export function RouterProvider(_props: RouterProviderProps) {
  return <TanStackRouterProvider router={router} />
}
