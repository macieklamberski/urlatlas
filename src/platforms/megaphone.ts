import { megaphone as feeds } from '../feeds/megaphone.js'
import { hosts, megaphone as pages } from '../pages/megaphone.js'
import { definePlatform } from '../utils/platforms.js'

export const megaphone = definePlatform({
  hosts,
  feeds,
  pages,
})
