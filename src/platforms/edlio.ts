import { edlio as feeds } from '../tables/feeds/edlio.js'
import { hosts, edlio as pages } from '../tables/pages/edlio.js'
import { definePlatform } from '../utils/platforms.js'

export const edlio = definePlatform({
  hosts,
  feeds,
  pages,
})
