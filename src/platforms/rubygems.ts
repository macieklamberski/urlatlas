import { rubygems as feeds } from '../tables/feeds/rubygems.js'
import { hosts, rubygems as pages } from '../tables/pages/rubygems.js'
import { definePlatform } from '../utils/platforms.js'

export const rubygems = definePlatform({
  hosts,
  feeds,
  pages,
})
