import { tildes as feeds } from '../feeds/tildes.js'
import { hosts, tildes as pages } from '../pages/tildes.js'
import { definePlatform } from '../utils/platforms.js'

export const tildes = definePlatform({
  hosts,
  feeds,
  pages,
})
