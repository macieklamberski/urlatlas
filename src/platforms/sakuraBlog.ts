import { sakuraBlog as feeds } from '../feeds/sakuraBlog.js'
import { hosts, sakuraBlog as pages } from '../pages/sakuraBlog.js'
import { definePlatform } from '../utils/platforms.js'

export const sakuraBlog = definePlatform({
  hosts,
  feeds,
  pages,
})
