import { comicfury as feeds } from '../tables/feeds/comicfury.js'
import { hosts, comicfury as pages } from '../tables/pages/comicfury.js'
import { definePlatform } from '../utils/platforms.js'

export const comicfury = definePlatform({
  hosts,
  feeds,
  pages,
})
