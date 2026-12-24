import { podlove as feeds } from '../tables/feeds/podlove.js'
import { podlove as pages } from '../tables/pages/podlove.js'
import { definePlatform } from '../utils/platforms.js'

export const podlove = definePlatform({
  feeds,
  pages,
})
