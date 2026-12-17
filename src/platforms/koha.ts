import { koha as feeds } from '../feeds/koha.js'
import { hosts, koha as pages } from '../pages/koha.js'
import { definePlatform } from '../utils/platforms.js'

export const koha = definePlatform({
  hosts,
  feeds,
  pages,
})
