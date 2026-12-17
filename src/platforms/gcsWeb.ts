import { gcsWeb as feeds } from '../feeds/gcsWeb.js'
import { hosts, gcsWeb as pages } from '../pages/gcsWeb.js'
import { definePlatform } from '../utils/platforms.js'

export const gcsWeb = definePlatform({
  hosts,
  feeds,
  pages,
})
