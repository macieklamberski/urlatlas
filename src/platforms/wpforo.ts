import { wpforo as feeds } from '../tables/feeds/wpforo.js'
import { wpforo as pages } from '../tables/pages/wpforo.js'
import { definePlatform } from '../utils/platforms.js'

export const wpforo = definePlatform({
  feeds,
  pages,
})
