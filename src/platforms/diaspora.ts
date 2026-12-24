import { diaspora as feeds } from '../tables/feeds/diaspora.js'
import { diaspora as pages } from '../tables/pages/diaspora.js'
import { definePlatform } from '../utils/platforms.js'

export const diaspora = definePlatform({
  feeds,
  pages,
})
