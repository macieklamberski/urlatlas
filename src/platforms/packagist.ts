import { packagist as feeds } from '../feeds/packagist.js'
import { hosts, packagist as pages } from '../pages/packagist.js'
import { definePlatform } from '../utils/platforms.js'

export const packagist = definePlatform({
  hosts,
  feeds,
  pages,
})
