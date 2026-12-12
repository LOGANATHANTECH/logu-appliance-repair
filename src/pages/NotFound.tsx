import { PageHero } from '../components/PageHero'
import type { PageProps } from './types'

export function NotFound(props: PageProps) {
  return <PageHero {...props} label={'Serving ' + props.city} title="Page not found"
    description={<a href="/">Return home</a>}/>
}
