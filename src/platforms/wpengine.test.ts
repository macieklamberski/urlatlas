import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { wpengine } from './wpengine.js'

const feedValues: Array<string> = [
  'https://example.wpenginepowered.com/feed/',
  'https://example.wpenginepowered.com/tag/news/feed/atom/',
  'https://example.wpengine.com/?feed=rss2',
  'https://example.wpengine.com/comments/feed/',
]

describe('wpengine', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no page kind', (value) => {
      expect(wpengine.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return every spelling of the Atom posts feed with the WordPress hint', () => {
      const value = { root: 'https://example.wpenginepowered.com' }
      const expected: FeedEntry = {
        uri: [
          'https://example.wpenginepowered.com/feed/atom/',
          'https://example.wpenginepowered.com/?feed=atom',
        ],
        hint: {
          key: 'wordpress:posts',
          format: 'atom',
        },
      }

      expect(wpengine.feeds.getFeedSpellings('posts', value, 'atom')).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the posts feed at the origin of a page', () => {
      const value = 'https://example.wpengine.com/2024/06/hello-world/'
      const expected = 'https://example.wpengine.com/feed/'
      const pageFeeds = wpengine.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts', {}, 'rss')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an alias spelling of the posts feed', () => {
      const value = 'https://example.wpenginepowered.com/?feed=rss2'

      expect(getMainFeedUrl(value, [wpengine])).toBeUndefined()
    })
  })
})
