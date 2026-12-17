import { homeland as feeds } from '../feeds/homeland.js'
import { homeland as pages } from '../pages/homeland.js'
import { definePlatform } from '../utils/platforms.js'

export const homeland = definePlatform({
  feeds,
  pages,
})
