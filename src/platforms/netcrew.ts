import { netcrew as feeds } from '../feeds/netcrew.js'
import { netcrew as pages } from '../pages/netcrew.js'
import { definePlatform } from '../utils/platforms.js'

export const netcrew = definePlatform({
  feeds,
  pages,
})
