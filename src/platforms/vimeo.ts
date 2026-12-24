import { vimeo as feeds } from '../tables/feeds/vimeo.js'
import { hosts, vimeo as pages } from '../tables/pages/vimeo.js'
import { definePlatform } from '../utils/platforms.js'

export const vimeo = definePlatform({
  hosts,
  feeds,
  pages,
})
