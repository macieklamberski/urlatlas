import { comicfury as feeds } from '../feeds/comicfury.js'
import { hosts, comicfury as pages } from '../pages/comicfury.js'
import { definePlatform } from '../utils/platforms.js'

export const comicfury = definePlatform({
  hosts,
  feeds,
  pages,
})
