import { neocities as feeds } from '../feeds/neocities.js'
import { hosts, neocities as pages } from '../pages/neocities.js'
import { definePlatform } from '../utils/platforms.js'

export const neocities = definePlatform({
  hosts,
  feeds,
  pages,
})
