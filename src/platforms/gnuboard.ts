import { gnuboard as feeds } from '../tables/feeds/gnuboard.js'
import { gnuboard as pages } from '../tables/pages/gnuboard.js'
import { definePlatform } from '../utils/platforms.js'

export const gnuboard = definePlatform({
  feeds,
  pages,
})
