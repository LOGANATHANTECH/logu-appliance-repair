import { useEffect, useState, type ComponentType } from 'react'
import { Booking } from './components/Booking'
import { Layout } from './components/Layout'
import { RepairDetails } from './components/RepairDetails'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'
import type { PageProps, ServiceProps } from './pages/types'
import { site } from './siteData'

const pages: Record<string, ComponentType<PageProps>> = {
  '/': Home,
  '/about/': About,
  '/contact/': Contact,
  '/services/': Services,
}

// A new siteData entry works immediately, even without a custom appliance page.
const repairs = import.meta.glob<ComponentType<ServiceProps>>('./pages/services/*.tsx', {
  eager: true,
  import: 'default',
})

export function App({ path }: { path: string }) {
  const [city, changeCity] = useState(site.cities[0])
  const [booking, open] = useState<string | null>(null)

  useEffect(() => {
    const saved = sessionStorage.getItem('city')
    if (saved && site.cities.includes(saved)) changeCity(saved)
  }, [])

  const service = site.services.find(item => item.path === path)
  const Page = pages[path] ?? NotFound
  const Repair = repairs['./pages' + path.slice(0, -1) + '.tsx'] ?? RepairDetails
  const book = () => open(path === '/' ? '' : service?.name ?? site.services[0].name)
  const props = { city, book }

  return (
    <Layout {...props} activePath={service ? '/services/' : path} changeCity={changeCity}>
      {service ? <Repair {...props} service={service}/> : <Page {...props}/>}
      {booking !== null && <Booking initial={booking} city={city} close={() => open(null)}/>}
    </Layout>
  )
}
