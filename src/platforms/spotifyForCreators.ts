import { spotifyForCreators as feeds } from '../tables/feeds/spotifyForCreators.js'
import { hosts, spotifyForCreators as pages } from '../tables/pages/spotifyForCreators.js'
import { definePlatform } from '../utils/platforms.js'

export const spotifyForCreators = definePlatform({
  hosts,
  feeds,
  pages,
})
