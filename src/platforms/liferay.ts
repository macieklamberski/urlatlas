import { liferay as feeds } from '../tables/feeds/liferay.js'
import { liferay as pages } from '../tables/pages/liferay.js'
import { definePlatform } from '../utils/platforms.js'

export const liferay = definePlatform({
  feeds,
  pages,
})
