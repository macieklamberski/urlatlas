import { describe, expect, it } from 'bun:test'
import { spotifyForCreators } from './spotifyForCreators.js'

describe('spotifyForCreators', () => {
  describe('pages', () => {
    it('should list every host its page rows write', () => {
      const expected = { exact: ['creators.spotify.com', 'podcasters.spotify.com', 'anchor.fm'] }

      expect(spotifyForCreators.hosts).toEqual(expected)
    })

    it('should own the retired podcasters.spotify.com host', () => {
      const value = 'https://podcasters.spotify.com/pod/show/example'

      expect(spotifyForCreators.isOwnHost(value)).toBe(true)
    })
  })
})
