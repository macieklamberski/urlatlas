import { podcloud as feeds } from '../tables/feeds/podcloud.js'
import { hosts, podcloud as pages } from '../tables/pages/podcloud.js'
import { definePlatform } from '../utils/platforms.js'

export const podcloud = definePlatform({
  hosts,
  feeds,
  pages,
})
