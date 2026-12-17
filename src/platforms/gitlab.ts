import { gitlab as feeds } from '../feeds/gitlab.js'
import { hosts, gitlab as pages } from '../pages/gitlab.js'
import { definePlatform } from '../utils/platforms.js'

export const gitlab = definePlatform({
  hosts,
  feeds,
  pages,
})
