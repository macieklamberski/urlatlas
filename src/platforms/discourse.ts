import { discourse as feeds } from '../feeds/discourse.js'
import { hosts, discourse as pages, periods } from '../pages/discourse.js'
import { definePlatform } from '../utils/platforms.js'

export const discourse = definePlatform({
  hosts,
  feeds,
  pages,
  values: { period: periods },
})
