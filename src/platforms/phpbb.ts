import { phpbb as feeds } from '../tables/feeds/phpbb.js'
import { phpbb as pages } from '../tables/pages/phpbb.js'
import { definePlatform } from '../utils/platforms.js'

export const phpbb = definePlatform({
  feeds,
  pages,
})
