import { vimeo as feeds } from '../feeds/vimeo.js'
import { hosts, vimeo as pages } from '../pages/vimeo.js'
import { definePlatform } from '../utils/platforms.js'

export const vimeo = definePlatform({
  hosts,
  feeds,
  pages,
})
