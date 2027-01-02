import { ketabnak as feeds } from '../tables/feeds/ketabnak.js'
import { hosts, ketabnak as pages } from '../tables/pages/ketabnak.js'
import { definePlatform } from '../utils/platforms.js'

export const ketabnak = definePlatform({
  hosts,
  feeds,
  pages,
})
