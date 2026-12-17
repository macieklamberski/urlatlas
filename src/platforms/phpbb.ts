import { phpbb as feeds } from '../feeds/phpbb.js'
import { phpbb as pages } from '../pages/phpbb.js'
import { definePlatform } from '../utils/platforms.js'

export const phpbb = definePlatform({
  feeds,
  pages,
})
