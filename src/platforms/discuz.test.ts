import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { discuz, discuzLegacy } from './discuz.js'

const feedValues: Array<string> = [
  'https://example.com/forum.php?mod=rss',
  'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0',
  'https://example.com/forum/forum.php?mod=rss&fid=22&auth=0',
  'https://example.com/home.php?mod=rss&uid=120506',
  'https://example.com/rss.php?auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum/rss.php?fid=22&auth=0',
  'https://example.com/forum-22-1.html',
]

describe('discuz', () => {
  describe('getFeedUrl', () => {
    it('should build the feed of the blog a member page names', () => {
      const value = 'https://example.com/bbs/space-uid-120506.html'
      const page = discuz.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.com/bbs/home.php?mod=rss&uid=120506'

      expect(discuz.feeds.getFeedUrl('blog', { values: page?.values ?? {} })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [discuz, discuzLegacy])).toBeUndefined()
    })
  })
})
