import { PageHero } from '../components/PageHero'
import { site } from '../siteData'
import type { PageProps } from './types'

export function Contact(props: PageProps) {
  return (
    <PageHero {...props} label="Contact us" title="Let’s talk repairs."
      description={'Request a visit in ' + props.city + '. Change cities above.'}
      image={site.pageImages.contact}
      secondary={site.phone ? <a href={'tel:' + site.phone}>{site.phone}</a> : undefined}>
      <p>Service areas · {site.cities.join(', ')}</p>
    </PageHero>
  )
}
