import { nethouse as feeds } from '../feeds/nethouse.js'
import { hosts, nethouse as pages } from '../pages/nethouse.js'
import { definePlatform } from '../utils/platforms.js'

export const nethouse = definePlatform({
  hosts,
  feeds,
  pages,
})
