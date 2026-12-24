import { opus as feeds } from '../tables/feeds/opus.js'
import { opus as pages } from '../tables/pages/opus.js'
import { definePlatform } from '../utils/platforms.js'

export const opus = definePlatform({
  feeds,
  pages,
})
