import { PageHero } from './PageHero'
import { ServiceGrid } from './ServiceGrid'
import type { ServiceProps } from '../pages/types'

type Props = ServiceProps & { scene?: { src: string; task: string } }

export function RepairDetails({ service, scene, ...props }: Props) {
  return (
    <>
      <PageHero {...props} label="Repair service" title={service.name + ' repair'}
        description={service.issues + '. All brands served in ' + props.city + '.'}
        image={scene ?? { src: service.image, task: service.name }} product={!scene}/>
      <ServiceGrid exclude={service}/>
    </>
  )
}
