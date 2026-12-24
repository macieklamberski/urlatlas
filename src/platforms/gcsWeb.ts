import { gcsWeb as feeds } from '../tables/feeds/gcsWeb.js'
import { hosts, gcsWeb as pages } from '../tables/pages/gcsWeb.js'
import { definePlatform } from '../utils/platforms.js'

export const gcsWeb = definePlatform({
  hosts,
  feeds,
  pages,
})
