import { packagist as feeds } from '../tables/feeds/packagist.js'
import { hosts, packagist as pages } from '../tables/pages/packagist.js'
import { definePlatform } from '../utils/platforms.js'

export const packagist = definePlatform({
  hosts,
  feeds,
  pages,
})
