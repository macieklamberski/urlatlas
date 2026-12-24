import { joomla as feeds } from '../tables/feeds/joomla.js'
import { joomla as pages } from '../tables/pages/joomla.js'
import { definePlatform } from '../utils/platforms.js'

export const joomla = definePlatform({
  feeds,
  pages,
})
