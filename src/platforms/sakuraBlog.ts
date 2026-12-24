import { sakuraBlog as feeds } from '../tables/feeds/sakuraBlog.js'
import { hosts, sakuraBlog as pages } from '../tables/pages/sakuraBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const sakuraBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
