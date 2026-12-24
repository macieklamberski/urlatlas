import { discourse as feeds } from '../tables/feeds/discourse.js'
import { hosts, discourse as pages, periods } from '../tables/pages/discourse.js'
import { definePlatform } from '../utils/platforms.js'

export const discourse = definePlatform({
  hosts,
  feeds,
  pages,
  values: { period: periods },
})
