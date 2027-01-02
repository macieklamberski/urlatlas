import { nuevosvecinos as feeds } from '../tables/feeds/nuevosvecinos.js'
import { hosts, nuevosvecinos as pages } from '../tables/pages/nuevosvecinos.js'
import { definePlatform } from '../utils/platforms.js'

export const nuevosvecinos = definePlatform({
  hosts,
  feeds,
  pages,
})
