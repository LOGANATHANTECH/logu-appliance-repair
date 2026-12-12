import { Showcase } from '../components/Showcase'
import { ServiceGrid } from '../components/ServiceGrid'
import type { PageProps } from './types'

export function Home(props: PageProps) {
  return (
    <>
      <Showcase {...props}/>
      <ServiceGrid/>
    </>
  )
}
