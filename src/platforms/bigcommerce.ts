import { bigcommerce as feeds } from '../feeds/bigcommerce.js'
import { hosts, bigcommerce as pages } from '../pages/bigcommerce.js'
import { definePlatform } from '../utils/platforms.js'

export const bigcommerce = definePlatform({
  hosts,
  feeds,
  pages,
})
