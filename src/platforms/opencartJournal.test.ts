import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { opencartJournal } from './opencartJournal.js'

const feedUrls: Array<string> = [
  'https://example.com/index.php?route=journal3/blog.feed',
  'https://example.com/index.php?route=journal3/blog/feed',
]

describe('opencartJournal', () => {
  describe('getMainFeedUrl', () => {
    it.each(feedUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [opencartJournal])).toBeUndefined()
    })
  })
})
