import { niconico as feeds } from '../feeds/niconico.js'
import { hosts, niconico as pages } from '../pages/niconico.js'
import { definePlatform } from '../utils/platforms.js'

export const niconico = definePlatform({
  hosts,
  feeds,
  pages,
})
