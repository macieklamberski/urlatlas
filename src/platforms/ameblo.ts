import { ameblo as feeds } from '../tables/feeds/ameblo.js'
import { hosts, ameblo as pages } from '../tables/pages/ameblo.js'
import { definePlatform } from '../utils/platforms.js'

export const ameblo = definePlatform({
  hosts,
  feeds,
  pages,
})
