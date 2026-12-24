import { friendica as feeds } from '../tables/feeds/friendica.js'
import { friendica as pages } from '../tables/pages/friendica.js'
import { definePlatform } from '../utils/platforms.js'

export const friendica = definePlatform({
  feeds,
  pages,
})
