import { friendica as feeds } from '../feeds/friendica.js'
import { friendica as pages } from '../pages/friendica.js'
import { definePlatform } from '../utils/platforms.js'

export const friendica = definePlatform({
  feeds,
  pages,
})
