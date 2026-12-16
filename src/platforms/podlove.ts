import { podlove as feeds } from '../feeds/podlove.js'
import { podlove as pages } from '../pages/podlove.js'
import { definePlatform } from '../utils/platforms.js'

export const podlove = definePlatform({
  feeds,
  pages,
})
