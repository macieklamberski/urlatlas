import { audiomack as feeds } from '../tables/feeds/audiomack.js'
import { hosts, audiomack as pages } from '../tables/pages/audiomack.js'
import { definePlatform } from '../utils/platforms.js'

export const audiomack = definePlatform({
  hosts,
  feeds,
  pages,
})
