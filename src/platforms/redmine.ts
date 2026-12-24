import { redmine as feeds } from '../tables/feeds/redmine.js'
import { hosts, redmine as pages } from '../tables/pages/redmine.js'
import { definePlatform } from '../utils/platforms.js'

export const redmine = definePlatform({
  hosts,
  feeds,
  pages,
})
