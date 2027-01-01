import { nuget as feeds } from '../tables/feeds/nuget.js'
import { nuget as pages } from '../tables/pages/nuget.js'
import { definePlatform } from '../utils/platforms.js'

export const nuget = definePlatform({
  feeds,
  pages,
})
