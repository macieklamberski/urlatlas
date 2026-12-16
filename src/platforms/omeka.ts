import { omeka as feeds } from '../feeds/omeka.js'
import { hosts, omeka as pages } from '../pages/omeka.js'
import { definePlatform } from '../utils/platforms.js'

export const omeka = definePlatform({
  hosts,
  feeds,
  pages,
})
