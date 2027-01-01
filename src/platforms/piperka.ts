import { piperka as feeds } from '../tables/feeds/piperka.js'
import { piperka as pages } from '../tables/pages/piperka.js'
import { definePlatform } from '../utils/platforms.js'

export const piperka = definePlatform({
  feeds,
  pages,
})
