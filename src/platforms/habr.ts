import { habr as feeds } from '../tables/feeds/habr.js'
import { hosts, habr as pages } from '../tables/pages/habr.js'
import { definePlatform } from '../utils/platforms.js'

export const habr = definePlatform({
  hosts,
  feeds,
  pages,
})
