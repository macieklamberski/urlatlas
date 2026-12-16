import { pypi as feeds } from '../feeds/pypi.js'
import { hosts, pypi as pages } from '../pages/pypi.js'
import { definePlatform } from '../utils/platforms.js'

export const pypi = definePlatform({
  hosts,
  feeds,
  pages,
})
