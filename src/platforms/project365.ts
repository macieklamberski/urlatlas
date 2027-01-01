import { project365 as feeds } from '../tables/feeds/project365.js'
import { hosts, project365 as pages } from '../tables/pages/project365.js'
import { definePlatform } from '../utils/platforms.js'

export const project365 = definePlatform({
  hosts,
  feeds,
  pages,
})
