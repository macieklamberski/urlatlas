import { presseportal as feeds } from '../tables/feeds/presseportal.js'
import { hosts, presseportal as pages } from '../tables/pages/presseportal.js'
import { definePlatform } from '../utils/platforms.js'

export const presseportal = definePlatform({
  hosts,
  feeds,
  pages,
})
