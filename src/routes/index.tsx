import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { healthOptions } from '@/api/generated/@tanstack/react-query.gen'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { t } = useTranslation()
  const health = useQuery({ ...healthOptions(), retry: false })

  const status = health.isPending
    ? t('home.apiChecking')
    : health.data?.status === 'ok'
      ? t('home.apiOk')
      : t('home.apiDown')

  return (
    <main className="page">
      <header className="logo">
        <img src="/icon.svg" alt="" />
        {t('app.name')}
      </header>
      <h1>{t('home.title')}</h1>
      <p>
        {t('home.apiStatus')}: <b className={health.isError ? 'neg' : undefined}>{status}</b>
      </p>
    </main>
  )
}
