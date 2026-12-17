import { edlio as feeds } from '../feeds/edlio.js'
import { hosts, edlio as pages } from '../pages/edlio.js'
import { definePlatform } from '../utils/platforms.js'

export const edlio = definePlatform({
  hosts,
  feeds,
  pages,
})
