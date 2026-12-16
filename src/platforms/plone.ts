import { plone as feeds } from '../feeds/plone.js'
import { plone as pages } from '../pages/plone.js'
import { definePlatform } from '../utils/platforms.js'

export const plone = definePlatform({
  feeds,
  pages,
})
