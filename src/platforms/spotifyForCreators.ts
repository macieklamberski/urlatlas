import { spotifyForCreators as feeds } from '../feeds/spotifyForCreators.js'
import { hosts, spotifyForCreators as pages } from '../pages/spotifyForCreators.js'
import { definePlatform } from '../utils/platforms.js'

export const spotifyForCreators = definePlatform({
  hosts,
  feeds,
  pages,
})
