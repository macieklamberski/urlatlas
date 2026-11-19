import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { soundon } from './soundon.js'

const claimedCases: Array<[string, FeedHint]> = [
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
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(soundon.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a podcast page', () => {
      const value = 'https://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on the player host', () => {
      const value = 'https://player.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a podcast path without .xml', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path outside /podcasts', () => {
      const value = 'https://feeds.soundon.fm/episodes/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a podcast', () => {
      const value = { podcastId: '0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f' }
      const expected = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(soundon.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should keep the case of an uppercase podcast id', () => {
      const value = { podcastId: '0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F' }
      const expected = 'https://feeds.soundon.fm/podcasts/0F4D2C1E-8A3B-4C5D-9E6F-7A8B9C0D1E2F.xml'

      expect(soundon.feeds.getFeedUrl('podcast', value)).toBe(expected)
    })

    it('should return undefined without a podcast id', () => {
      const value = {}

      expect(soundon.feeds.getFeedUrl('podcast', value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a feed under http over https', () => {
      const value = 'http://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'
      const expected = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(getMainFeedUrl(value, [soundon])).toBe(expected)
    })

    it('should return undefined for a feed already on its main URL', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml'

      expect(getMainFeedUrl(value, [soundon])).toBeUndefined()
    })

    it('should return undefined for a feed with a query', () => {
      const value = 'https://feeds.soundon.fm/podcasts/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f.xml?r=1'

      expect(getMainFeedUrl(value, [soundon])).toBeUndefined()
    })

    it('should return undefined for a podcast page', () => {
      const value = 'http://player.soundon.fm/p/0f4d2c1e-8a3b-4c5d-9e6f-7a8b9c0d1e2f'

      expect(getMainFeedUrl(value, [soundon])).toBeUndefined()
    })
  })
})
