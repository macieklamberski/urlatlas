import { hatenaBookmark as feeds } from '../tables/feeds/hatenaBookmark.js'
import { categories, hosts, hatenaBookmark as pages } from '../tables/pages/hatenaBookmark.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenaBookmark = definePlatform({
  hosts,
  feeds,
  pages,
  values: { category: categories },
})
