import { kickstarter as feeds } from '../feeds/kickstarter.js'
import { hosts, kickstarter as pages } from '../pages/kickstarter.js'
import { definePlatform } from '../utils/platforms.js'

export const kickstarter = definePlatform({
  hosts,
  feeds,
  pages,
})
