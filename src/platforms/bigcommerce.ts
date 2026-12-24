import { bigcommerce as feeds } from '../tables/feeds/bigcommerce.js'
import { hosts, bigcommerce as pages } from '../tables/pages/bigcommerce.js'
import { definePlatform } from '../utils/platforms.js'

export const bigcommerce = definePlatform({
  hosts,
  feeds,
  pages,
})
