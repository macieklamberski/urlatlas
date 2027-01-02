import { podplayStudio as feeds } from '../tables/feeds/podplayStudio.js'
import { hosts, podplayStudio as pages } from '../tables/pages/podplayStudio.js'
import { definePlatform } from '../utils/platforms.js'

export const podplayStudio = definePlatform({
  hosts,
  feeds,
  pages,
})
