import { docusaurus as feeds } from '../tables/feeds/docusaurus.js'
import { docusaurus as pages } from '../tables/pages/docusaurus.js'
import { definePlatform } from '../utils/platforms.js'

export const docusaurus = definePlatform({
  feeds,
  pages,
})
