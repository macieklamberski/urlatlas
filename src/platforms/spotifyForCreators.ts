import { spotifyForCreators as feeds } from '../feeds/spotifyForCreators.js'
import { hosts, spotifyForCreators as pages } from '../pages/spotifyForCreators.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated Spotify for Creators pages redirect to open.spotify.com, which links no feed. */
export const spotifyForCreators = definePlatform({
  hosts,
  feeds,
  pages,
  deprecated: {
    reason: 'Spotify for Creators pages redirect to open.spotify.com, which links no feed.',
    date: '2026-12-17',
  },
})
