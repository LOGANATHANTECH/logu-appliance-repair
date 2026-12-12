import type { ReactNode } from 'react'
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react'
import type { PageProps } from '../pages/types'

type HeroProps = PageProps & {
  label: string
  title: string
  description: ReactNode
  image?: { src: string; task: string }
  product?: boolean
  dark?: boolean
  secondary?: ReactNode
  children?: ReactNode
}

export function PageHero({
  city, book, label, title, description, image, product, dark, secondary, children
}: HeroProps) {
  return (
    <section className={dark ? 'ice about' : 'ice'}>
      <div className="wrap hero">
        <div>
          <small><i/> {label}</small>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="actions">
            <button className="btn" onClick={book}>Book a visit <ArrowRight/></button>
            {secondary ?? <a className="btn light" href="/services/">Services <ArrowRight/></a>}
          </div>
          {children}
        </div>
        {image && (
          <div className={product ? 'visual product' : 'visual'}>
            <img src={image.src} alt={image.task}/>
            <div className="badge">
              <span><ShieldCheck/></span>
              <div>Doorstep service<b><MapPin size={13}/>{city}</b></div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
