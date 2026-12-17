import { joomla as feeds } from '../feeds/joomla.js'
import { joomla as pages } from '../pages/joomla.js'
import { definePlatform } from '../utils/platforms.js'

export const joomla = definePlatform({
  feeds,
  pages,
})
