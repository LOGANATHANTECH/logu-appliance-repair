import { CalendarDays } from 'lucide-react'
import { site } from '../siteData'

export function HowItWorks() {
  return (
    <section className="dark">
      <div className="wrap block">
        <small><CalendarDays size={17}/> How it works</small>
        <h2>From request to repair</h2>
        <div className="steps">
          {site.steps.map(([title, desc], i) => (
            <article key={title}>
              <strong>0{i + 1}</strong><h3>{title}</h3><p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
