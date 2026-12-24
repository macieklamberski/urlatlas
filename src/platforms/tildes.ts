import { tildes as feeds } from '../tables/feeds/tildes.js'
import { hosts, tildes as pages } from '../tables/pages/tildes.js'
import { definePlatform } from '../utils/platforms.js'

export const tildes = definePlatform({
  hosts,
  feeds,
  pages,
})
