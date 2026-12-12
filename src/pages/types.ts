import type { site } from '../siteData'

export type PageProps = { city: string; book: () => void }
export type Service = (typeof site.services)[number]
export type ServiceProps = PageProps & { service: Service }
