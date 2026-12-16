import { dokuwiki as feeds } from '../feeds/dokuwiki.js'
import { dokuwiki as pages } from '../pages/dokuwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const dokuwiki = definePlatform({
  feeds,
  pages,
})
