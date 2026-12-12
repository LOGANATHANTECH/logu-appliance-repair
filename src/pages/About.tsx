import { PageHero } from '../components/PageHero'
import { site } from '../siteData'
import type { PageProps } from './types'

export function About(props: PageProps) {
  return (
    <PageHero {...props} dark label="About us" title={site.name}
      description={site.about} image={site.pageImages.about}/>
  )
}
