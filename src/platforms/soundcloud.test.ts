import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { soundcloud } from './soundcloud.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://feeds.soundcloud.com/playlists/soundcloud:sets:90883409/sounds.rss',
    { key: 'soundcloud:playlist' },
  ],
  [
    'https://feeds.soundcloud.com/users/soundcloud:users:1613713/sounds.rss',
    { key: 'soundcloud:tracks' },
  ],
]

describe('soundcloud', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(soundcloud.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a user feed with a word in place of the id', () => {
      const value = 'https://feeds.soundcloud.com/users/soundcloud:users:alice/sounds.rss'

      expect(soundcloud.feeds.getFeedHint(value)).toBeUndefined()
    })
  })
})
