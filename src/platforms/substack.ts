import { substack as feeds } from '../feeds/substack.js'
import { hosts, substack as pages } from '../pages/substack.js'
import { definePlatform } from '../utils/platforms.js'

export const substack = definePlatform({
  hosts,
  feeds,
  pages,
})
