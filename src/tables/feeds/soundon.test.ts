import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase } from '../../platforms/cases.js'
import { expectFeedHint } from '../../platforms/cases.js'
import { soundon } from './soundon.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml',
    { key: 'soundon:podcast' },
  ],
  [
    'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml?r=1',
    { key: 'soundon:podcast' },
  ],
  [
    'http://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml',
    { key: 'soundon:podcast' },
  ],
  [
    'https://feeds.soundon.fm/podcasts/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F.xml',
    { key: 'soundon:podcast' },
  ],
]

describe('soundon', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(soundon, [value, expected], false)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the player host', () => {
      const value = 'https://player.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast path without .xml', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path outside /podcasts', () => {
      const value = 'https://feeds.soundon.fm/episodes/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' }
      const expected = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.getFeedUrl('podcast', { values: value })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should keep the scheme of a feed under http', () => {
      const value = 'http://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'
      const expected = 'http://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.getMainFeedUrl(value)).toBe(expected)
    })

    it('should keep a feed with a query', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml?r=1'

      expect(soundon.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'http://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
