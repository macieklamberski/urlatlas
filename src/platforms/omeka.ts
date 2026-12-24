import { omeka as feeds } from '../tables/feeds/omeka.js'
import { hosts, omeka as pages } from '../tables/pages/omeka.js'
import { definePlatform } from '../utils/platforms.js'

export const omeka = definePlatform({
  hosts,
  feeds,
  pages,
})
