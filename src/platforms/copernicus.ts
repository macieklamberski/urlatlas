import { copernicus as feeds } from '../tables/feeds/copernicus.js'
import { hosts, copernicus as pages } from '../tables/pages/copernicus.js'
import { definePlatform } from '../utils/platforms.js'

export const copernicus = definePlatform({
  hosts,
  feeds,
  pages,
})
