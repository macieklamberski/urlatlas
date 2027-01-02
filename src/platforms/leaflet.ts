import { leaflet as feeds } from '../tables/feeds/leaflet.js'
import { hosts, leaflet as pages } from '../tables/pages/leaflet.js'
import { definePlatform } from '../utils/platforms.js'

export const leaflet = definePlatform({
  hosts,
  feeds,
  pages,
})
