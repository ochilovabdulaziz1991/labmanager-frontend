import type { QueryClient } from '@tanstack/react-query'
import {
  createRootRouteWithContext,
  Link,
  Outlet,
  type ErrorComponentProps,
} from '@tanstack/react-router'
import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { ReloadPrompt } from '@/pwa/ReloadPrompt'

export interface RouterContext {
  queryClient: QueryClient
}

// Devtools are loaded only in development; the import is dropped from production builds.
const Devtools = import.meta.env.DEV
  ? lazy(() => import('@/app/Devtools'))
  : () => null

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: NotFound,
  errorComponent: RootError,
})

function RootLayout() {
  return (
    <>
      <Outlet />
      <ReloadPrompt />
      <Suspense>
        <Devtools />
      </Suspense>
    </>
  )
}

function NotFound() {
  const { t } = useTranslation()
  return (
    <main className="page page-center">
      <h1>{t('notFound.title')}</h1>
      <Link to="/">{t('notFound.back')}</Link>
    </main>
  )
}

function RootError({ reset }: ErrorComponentProps) {
  const { t } = useTranslation()
  return (
    <main className="page page-center">
      <h1>{t('error.title')}</h1>
      <button type="button" className="btn primary" onClick={reset}>
        {t('error.retry')}
      </button>
    </main>
  )
}
