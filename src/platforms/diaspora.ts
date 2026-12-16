import { diaspora as feeds } from '../feeds/diaspora.js'
import { diaspora as pages } from '../pages/diaspora.js'
import { definePlatform } from '../utils/platforms.js'

export const diaspora = definePlatform({
  feeds,
  pages,
})
