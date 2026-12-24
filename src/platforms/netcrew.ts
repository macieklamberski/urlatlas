import { netcrew as feeds } from '../tables/feeds/netcrew.js'
import { netcrew as pages } from '../tables/pages/netcrew.js'
import { definePlatform } from '../utils/platforms.js'

export const netcrew = definePlatform({
  feeds,
  pages,
})
