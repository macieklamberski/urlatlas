import { soundcloud as feeds } from '../feeds/soundcloud.js'
import { hosts, soundcloud as pages } from '../pages/soundcloud.js'
import { definePlatform } from '../utils/platforms.js'

export const soundcloud = definePlatform({
  hosts,
  feeds,
  pages,
})
