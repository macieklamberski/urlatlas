import { ameblo as feeds } from '../feeds/ameblo.js'
import { hosts, ameblo as pages } from '../pages/ameblo.js'
import { definePlatform } from '../utils/platforms.js'

export const ameblo = definePlatform({
  hosts,
  feeds,
  pages,
})
