import { audioboom as feeds } from '../feeds/audioboom.js'
import { hosts, audioboom as pages } from '../pages/audioboom.js'
import { definePlatform } from '../utils/platforms.js'

export const audioboom = definePlatform({
  hosts,
  feeds,
  pages,
})
