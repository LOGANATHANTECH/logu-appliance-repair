import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Check, CircleCheck, House, Menu, X } from 'lucide-react'
import { site } from '../siteData'
import { Picker } from './Picker'
import { HowItWorks } from './HowItWorks'
import { Faq } from './Faq'
import type { PageProps } from '../pages/types'

type LayoutProps = PageProps & {
  activePath: string
  changeCity: (city: string) => void
  children: ReactNode
}

export function Layout({ activePath, city, changeCity, book, children }: LayoutProps) {
  const [menu, toggle] = useState(false)
  const [notice, notify] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => notify(''), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('seen')
      }
    })
    document.querySelectorAll('article,details').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [activePath])

  function selectCity(value: string) {
    changeCity(value)
    sessionStorage.setItem('city', value)
    toggle(false)
    notify(value)
  }

  const [brand, ...suffix] = site.name.split(' ')
  const logo = (
    <a href="/" className="logo">
      <span><House strokeWidth={2.6}/><Check size={12} strokeWidth={4}/></span>
      <b>{brand}<sub>{suffix.join(' ')}</sub></b>
    </a>
  )
  const links = Object.entries(site.pages).map(([href, title]) => (
    <a key={href} href={href} className={activePath === href ? 'active' : ''}>{title}</a>
  ))

  return (
    <div style={{ '--blue': site.accent } as CSSProperties}>
      <header>
        <div className="wrap row">
          {logo}
          <nav className={menu ? 'show' : ''}>{links}</nav>
          <Picker name="City" values={site.cities} initial={city} onPick={selectCity}/>
          {notice && <div role="status" className="toast"><CircleCheck/> Thanks! Your city is set to {notice}.</div>}
          <button className="btn" onClick={book}>Book a service <ArrowUpRight/></button>
          <button className="menu" aria-label="Menu" aria-expanded={menu} onClick={() => toggle(!menu)}>
            {menu ? <X/> : <Menu/>}
          </button>
        </div>
      </header>
      <main onClick={() => menu && toggle(false)}>
        {children}
        <HowItWorks/>
        <Faq/>
      </main>
      <footer>
        <div className="wrap row">
          {logo}{links}
          <button className="btn" onClick={book}>Book a service <ArrowRight/></button>
        </div>
      </footer>
    </div>
  )
}
