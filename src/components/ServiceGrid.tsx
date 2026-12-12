import { ArrowRight, ArrowUpRight, Wrench } from 'lucide-react'
import { site } from '../siteData'
import type { Service } from '../pages/types'

type GridProps = { catalog?: boolean; exclude?: Service }

export function ServiceGrid({ catalog, exclude }: GridProps) {
  return (
    <section className="wrap block" id="services">
      <div className="row">
        <div>
          <small><Wrench size={16}/> Our services</small>
          {catalog ? <h1>Appliance services</h1> :
            <h2>{exclude ? 'Other services' : 'What needs fixing?'}</h2>}
        </div>
        {!catalog && !exclude &&
          <a className="more" href="/services/">View all services <ArrowRight/></a>}
      </div>
      <div className="grid">
        {site.services.filter(s => s.path !== exclude?.path).map((s, i) => (
          <article key={s.path} style={{ animationDelay: i * 65 + 'ms' }}>
            <a href={s.path}>
              <img src={s.image} alt=""/>{s.name}
              {catalog && <p>{s.issues}</p>}
              <ArrowUpRight size={18}/>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
