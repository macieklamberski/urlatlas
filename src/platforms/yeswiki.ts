import { yeswiki as feeds } from '../feeds/yeswiki.js'
import { yeswiki as pages } from '../pages/yeswiki.js'
import { definePlatform } from '../utils/platforms.js'

export const yeswiki = definePlatform({
  feeds,
  pages,
})
