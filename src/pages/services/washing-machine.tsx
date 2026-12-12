import { RepairDetails } from '../../components/RepairDetails'
import type { ServiceProps } from '../types'
import { site } from '../../siteData'

export default function WashingMachine(props: ServiceProps) {
  return <RepairDetails {...props} scene={site.scenes[0]}/>
}
