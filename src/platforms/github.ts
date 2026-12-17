import { github as feeds } from '../feeds/github.js'
import { hosts, github as pages } from '../pages/github.js'
import { definePlatform } from '../utils/platforms.js'

export const github = definePlatform({
  hosts,
  feeds,
  pages,
})
