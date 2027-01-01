import { aspitalia as feeds } from '../tables/feeds/aspitalia.js'
import { aspitalia as pages } from '../tables/pages/aspitalia.js'
import { definePlatform } from '../utils/platforms.js'

export const aspitalia = definePlatform({
  feeds,
  pages,
})
