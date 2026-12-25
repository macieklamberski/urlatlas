import { describe, expect, it } from 'bun:test'
import { getMainFeedUrl } from '../utils/feeds.js'
import { vbulletin, vbulletinLegacy } from './vbulletin.js'

const feedValues: Array<string> = [
  'https://example.com/external?type=rss2',
  'https://example.com/forum/external?type=rss2&nodeid=12',
  'https://example.com/forum/external?type=rss2&nodeid=12',
  'https://example.com/external.php?type=RSS2',
  'https://example.com/forum/external.php?type=RSS2&forumids=12',
  'https://example.com/forum/external.php?type=RSS2&forumids=12',
  'https://example.com/blog_external.php?type=RSS2',
  'https://example.com/forum/blog_external.php?type=RSS2&bloguserid=23198',
  'https://example.com/forum/forumdisplay.php?f=12',
]

describe('vbulletin', () => {
  describe('getMainFeedUrl', () => {
    it.each(feedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [vbulletin, vbulletinLegacy])).toBeUndefined()
    })
  })
})

describe('vbulletinLegacy', () => {
  describe('getFeedUrl for a blog', () => {
    it('should build the feed of the blog a friendly URL names', () => {
      const value = 'https://example.com/forum/blog.php?23198-decensored'
      const page = vbulletinLegacy.pages.readUrl(value, { isAnyHost: true })
      const expected = 'https://example.com/forum/blog_external.php?type=RSS2&bloguserid=23198'

      expect(vbulletinLegacy.feeds.getFeedUrl('blog', { values: page?.values ?? {} })).toBe(
        expected,
      )
    })
  })

  describe('pages', () => {
    it('should build the forum feed of a friendly forum URL', () => {
      const value = 'https://example.com/forum/forumdisplay.php?12-General-Chat'
      const options = { isAnyHost: true }
      const page = vbulletinLegacy.pages.readUrl(value, options)
      const expected = 'https://example.com/forum/external.php?type=RSS2&forumids=12'

      expect(vbulletinLegacy.feeds.getFeedUrl('forum', { values: page?.values ?? {} })).toBe(
        expected,
      )
    })
  })
})
