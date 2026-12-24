import { megaphone as feeds } from '../tables/feeds/megaphone.js'
import { hosts, megaphone as pages } from '../tables/pages/megaphone.js'
import { definePlatform } from '../utils/platforms.js'

export const megaphone = definePlatform({
  hosts,
  feeds,
  pages,
})
