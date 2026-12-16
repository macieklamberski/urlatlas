import { pukiwiki as feeds } from '../feeds/pukiwiki.js'
import { pukiwiki as pages } from '../pages/pukiwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const pukiwiki = definePlatform({
  feeds,
  pages,
})
