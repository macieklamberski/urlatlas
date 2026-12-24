import { pypi as feeds } from '../tables/feeds/pypi.js'
import { hosts, pypi as pages } from '../tables/pages/pypi.js'
import { definePlatform } from '../utils/platforms.js'

export const pypi = definePlatform({
  hosts,
  feeds,
  pages,
})
