import { djangoSnippets as feeds } from '../tables/feeds/djangoSnippets.js'
import { djangoSnippets as pages } from '../tables/pages/djangoSnippets.js'
import { definePlatform } from '../utils/platforms.js'

export const djangoSnippets = definePlatform({
  feeds,
  pages,
})
