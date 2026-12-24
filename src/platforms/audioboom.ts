import { audioboom as feeds } from '../tables/feeds/audioboom.js'
import { hosts, audioboom as pages } from '../tables/pages/audioboom.js'
import { definePlatform } from '../utils/platforms.js'

export const audioboom = definePlatform({
  hosts,
  feeds,
  pages,
})
