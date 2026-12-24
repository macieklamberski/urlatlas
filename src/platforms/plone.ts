import { plone as feeds } from '../tables/feeds/plone.js'
import { plone as pages } from '../tables/pages/plone.js'
import { definePlatform } from '../utils/platforms.js'

export const plone = definePlatform({
  feeds,
  pages,
})
