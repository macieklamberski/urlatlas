import { dokuwiki as feeds } from '../tables/feeds/dokuwiki.js'
import { dokuwiki as pages } from '../tables/pages/dokuwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const dokuwiki = definePlatform({
  feeds,
  pages,
})
