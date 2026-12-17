import { podcloud as feeds } from '../feeds/podcloud.js'
import { hosts, podcloud as pages } from '../pages/podcloud.js'
import { definePlatform } from '../utils/platforms.js'

export const podcloud = definePlatform({
  hosts,
  feeds,
  pages,
})
