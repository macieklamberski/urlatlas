import { habr as feeds } from '../feeds/habr.js'
import { hosts, habr as pages } from '../pages/habr.js'
import { definePlatform } from '../utils/platforms.js'

export const habr = definePlatform({
  hosts,
  feeds,
  pages,
})
