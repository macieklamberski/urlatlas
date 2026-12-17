import { gnuboard as feeds } from '../feeds/gnuboard.js'
import { gnuboard as pages } from '../pages/gnuboard.js'
import { definePlatform } from '../utils/platforms.js'

export const gnuboard = definePlatform({
  feeds,
  pages,
})
