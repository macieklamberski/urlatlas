import { redmine as feeds } from '../feeds/redmine.js'
import { hosts, redmine as pages } from '../pages/redmine.js'
import { definePlatform } from '../utils/platforms.js'

export const redmine = definePlatform({
  hosts,
  feeds,
  pages,
})
