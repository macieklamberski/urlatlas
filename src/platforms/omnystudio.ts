import { omnystudio as feeds } from '../tables/feeds/omnystudio.js'
import { hosts, omnystudio as pages } from '../tables/pages/omnystudio.js'
import { definePlatform } from '../utils/platforms.js'

export const omnystudio = definePlatform({
  hosts,
  feeds,
  pages,
})
