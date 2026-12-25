import { describe, expect, it } from 'bun:test'
import { megaphone } from './megaphone.js'

describe('megaphone', () => {
  describe('hosts', () => {
    it('should list the feed host and the two embed hosts', () => {
      const expected = {
        exact: ['feeds.megaphone.fm', 'playlist.megaphone.fm', 'player.megaphone.fm'],
      }

      expect(megaphone.hosts).toEqual(expected)
    })
  })
})
